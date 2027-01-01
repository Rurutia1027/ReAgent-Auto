import { createClient } from "redis";

import { redisURL } from "./env";

export function saTokenKey(token: string) {
  return `Authorization:login:token:${token}`;
}

export function saSessionKey(userId: string) {
  return `Authorization:login:session:${userId}`;
}

export async function saTokenLoginId(token: string) {
  const client = createClient({ url: redisURL() });
  await client.connect();
  try {
    return await client.get(saTokenKey(token));
  } finally {
    await client.disconnect();
  }
}

export async function saTokenExists(token: string) {
  const client = createClient({ url: redisURL() });
  await client.connect();
  try {
    return (await client.exists(saTokenKey(token))) === 1;
  } finally {
    await client.disconnect();
  }
}

export async function saSessionExists(userId: string) {
  const client = createClient({ url: redisURL() });
  await client.connect();
  try {
    return (await client.exists(saSessionKey(userId))) === 1;
  } finally {
    await client.disconnect();
  }
}
