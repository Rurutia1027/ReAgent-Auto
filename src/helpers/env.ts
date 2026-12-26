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
  