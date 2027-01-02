export function e2eCredentials() {
    return {
      username: process.env.E2E_USERNAME || "admin",
      password: process.env.E2E_PASSWORD || "admin"
    };
  }
  
  export function apiBaseURL() {
    const raw = process.env.API_BASE_URL || "http://127.0.0.1:9090/api/ragent";
    return raw.endsWith("/") ? raw : `${raw}/`;
  }

  export function databaseURL() {
    return process.env.DATABASE_URL || "postgres://postgres:postgres@127.0.0.1:5432/ragent";
  }

  export function redisURL() {
    return process.env.REDIS_URL || "redis://:123456@127.0.0.1:6379";
  }
  