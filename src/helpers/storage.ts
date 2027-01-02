import { type Page } from "@playwright/test";

export type StoredUser = {
  userId: string;
  username: string;
  role: string;
  avatar: string | null;
  token: string;
};

export type AuthStorage = {
  token: string | null;
  user: StoredUser | null;
  githubStars: { count: number; at: number } | null;
};

export async function readAuthStorage(page: Page): Promise<AuthStorage> {
  return page.evaluate(() => {
    const token = window.localStorage.getItem("ragent_token");
    const rawUser = window.localStorage.getItem("ragent_user");
    const rawStars = window.localStorage.getItem("ragent.github-stars");

    return {
      token,
      user: rawUser ? JSON.parse(rawUser) : null,
      githubStars: rawStars ? JSON.parse(rawStars) : null
    };
  });
}

export async function writeAuthStorage(page: Page, token: string, user: StoredUser) {
  await page.evaluate(
    ({ nextToken, nextUser }) => {
      window.localStorage.setItem("ragent_token", nextToken);
      window.localStorage.setItem("ragent_user", JSON.stringify(nextUser));
    },
    { nextToken: token, nextUser: user }
  );
}
