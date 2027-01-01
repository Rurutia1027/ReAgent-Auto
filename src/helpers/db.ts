import { Client } from "pg";

import { databaseURL } from "./env";

export type DbUser = {
  id: string;
  username: string;
  role: string;
  avatar: string | null;
  deleted: number;
};

async function withClient<T>(fn: (client: Client) => Promise<T>) {
  const client = new Client({ connectionString: databaseURL() });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}

export async function userByUsername(username: string, includeDeleted = false) {
  return withClient(async (client) => {
    const result = await client.query<DbUser>(
      `select id, username, role, avatar, deleted
       from t_user
       where username = $1
         and ($2::boolean or deleted = 0)
       order by deleted asc
       limit 1`,
      [username, includeDeleted]
    );
    return result.rows[0] ?? null;
  });
}

export async function userById(userId: string) {
  return withClient(async (client) => {
    const result = await client.query<DbUser>(
      `select id, username, role, avatar, deleted
       from t_user
       where id = $1
       limit 1`,
      [userId]
    );
    return result.rows[0] ?? null;
  });
}
