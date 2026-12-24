import test from "node:test";
import assert from "node:assert/strict";
import { apiClient, authAPI, authMessage } from "./client.js";

test("recovery posts only the expected fields and rejects malformed confirmations", async (t) => {
  const original = apiClient.defaults.adapter;
  const storage = globalThis.localStorage;
  t.after(() => {
    apiClient.defaults.adapter = original;
    globalThis.localStorage = storage;
  });
  globalThis.localStorage = { getItem: () => null };
  const calls = [];
  apiClient.defaults.adapter = async (config) => {
    calls.push([
      config.method,
      config.url,
      Object.keys(JSON.parse(config.data)),
    ]);
    return {
      data: calls.length <= 2 ? { message: "accepted" } : {},
      status: 200,
      config,
    };
  };
  await authAPI.forgotPassword("studio@example.org");
  await authAPI.resetPassword("opaque", "replacement");
  assert.deepEqual(calls, [
    ["post", "/api/auth/forgot-password", ["email"]],
    ["post", "/api/auth/reset-password", ["token", "password"]],
  ]);
  await assert.rejects(
    authAPI.forgotPassword("studio@example.org"),
    /Unexpected server response/,
  );
});

test("authentication errors show validation details and distinguish offline requests", () => {
  assert.match(authMessage({ isAxiosError: true }), /Cannot reach/);
  assert.equal(
    authMessage({ response: { data: { detail: [{ msg: "Invalid email" }] } } }),
    "Invalid email",
  );
});
