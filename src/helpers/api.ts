import { expect, type APIRequestContext, type APIResponse } from "@playwright/test";

export type ApiResult<T> = {
  code: string;
  data: T;
  message: string | null;
  requestId: string | null;
  success: boolean;
};

export type LoginData = {
  userId: string;
  role: string;
  token: string;
  avatar: string | null;
};

export type CurrentUserData = {
  userId: string;
  username: string;
  role: string;
  avatar: string | null;
};

export type UserRecord = {
  id: string;
  username: string;
  role: string;
  avatar: string | null;
};

export async function readResult<T>(response: APIResponse): Promise<ApiResult<T>> {
  expect(response.ok()).toBeTruthy();
  return (await response.json()) as ApiResult<T>;
}

export async function loginByApi(
  request: APIRequestContext,
  username: string,
  password: string
) {
  const response = await request.post("auth/login", {
    data: { username, password }
  });
  return readResult<LoginData>(response);
}

export async function getCurrentUser(request: APIRequestContext, token: string) {
  const response = await request.get("user/me", {
    headers: { Authorization: token }
  });
  return readResult<CurrentUserData>(response);
}

export async function createUserByApi(
  request: APIRequestContext,
  token: string,
  payload: { username: string; password: string; role: "admin" | "user"; avatar?: string }
) {
  const response = await request.post("users", {
    headers: { Authorization: token },
    data: payload
  });
  return readResult<string>(response);
}

export async function updateUserByApi(
  request: APIRequestContext,
  token: string,
  userId: string,
  payload: { username?: string; password?: string; role?: "admin" | "user"; avatar?: string }
) {
  const response = await request.put(`users/${userId}`, {
    headers: { Authorization: token },
    data: payload
  });
  return readResult<null>(response);
}

export async function deleteUserByApi(
  request: APIRequestContext,
  token: string,
  userId: string
) {
  const response = await request.delete(`users/${userId}`, {
    headers: { Authorization: token }
  });
  return readResult<null>(response);
}
