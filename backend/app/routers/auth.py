from fastapi import APIRouter, BackgroundTasks, Request, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.security import create_access_token, decode_access_token
from app.database import get_db
from app.models.user import User
from app.schemas.auth import (
    MessageResponse,
    RecoveryRequest,
    PasswordResetRequest,
    TokenResponse,
    UserLoginRequest,
    UserRegisterRequest,
    UserResponse,
)
from app.services import recovery
from app.services.auth_service import (
    authenticate_user,
    get_user_by_id,
    register_user,
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

security_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security_scheme),
    db: Session = Depends(get_db)
) -> User:
    """Dependency to retrieve the currently authenticated user from Bearer JWT."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    if not credentials or not credentials.credentials:
        raise credentials_exception

    token = credentials.credentials
    payload = decode_access_token(token)
    if payload is None:
        raise credentials_exception

    user_id_str = payload.get("sub")
    if user_id_str is None:
        raise credentials_exception

    try:
        user_id = int(user_id_str)
    except (ValueError, TypeError):
        raise credentials_exception

    user = get_user_by_id(db, user_id=user_id)
    if user is None or payload.get("sv", 0) != recovery.session_version(db, user_id):
        raise credentials_exception

    return user


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user account"
)
def register(user_in: UserRegisterRequest, db: Session = Depends(get_db)):
    """Register a new user, hash password with Argon2, and return safe user info."""
    return register_user(db=db, user_in=user_in)


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    summary="Authenticate user and return JWT access token"
)
def login(login_data: UserLoginRequest, db: Session = Depends(get_db)):
    """Validate credentials and issue a signed JWT access token."""
    user = authenticate_user(db=db, email=login_data.email, password=login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(subject=user.id, session_version=recovery.session_version(db, user.id))
    return TokenResponse(access_token=access_token, token_type="bearer")


@router.get(
    "/me",
    response_model=UserResponse,
    status_code=status.HTTP_200_OK,
    summary="Get current authenticated user profile"
)
def get_me(current_user: User = Depends(get_current_user)):
    """Return the profile data of the currently logged-in user."""
    return current_user


@router.post(
    "/logout",
    response_model=MessageResponse,
    status_code=status.HTTP_200_OK,
    summary="Logout user"
)
def logout():
    """
    Stateless JWT logout endpoint.
    Clients should clear their stored JWT token from local storage / cookies.
    """
    return MessageResponse(
        message="Successfully logged out. Please discard your access token on the client."
    )



@router.post("/forgot-password", response_model=MessageResponse, status_code=202)
def forgot_password(data: RecoveryRequest, request: Request, tasks: BackgroundTasks,
                    db: Session = Depends(get_db)):
    email = data.email.strip().lower()
    recovery.limit("request:" + (request.client.host if request.client else "unknown"), 15)
    recovery.limit("email:" + recovery.digest(email), 3)
    mail = recovery.prepare_mail()
    tasks.add_task(recovery.deliver, db.get_bind(), email, *mail)
    return MessageResponse(message="Recovery request accepted.")


@router.post("/reset-password", response_model=MessageResponse)
def reset_password(data: PasswordResetRequest, request: Request, db: Session = Depends(get_db)):
    recovery.limit("reset:" + (request.client.host if request.client else "unknown"), 30)
    recovery.reset_password(db, data.token, data.password)
    return MessageResponse(message="Password updated.")
