import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "ag_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const DEV_SECRET = "arjangill-dev-secret-change-me";
const DEV_PASSWORD = "arjangill";

function secret() {
  return process.env.AUTH_SECRET || DEV_SECRET;
}

export function getCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || DEV_PASSWORD,
  };
}

/**
 * Problems that make the admin unsafe to expose. The built-in secret and
 * password are public (they are in this repo), so in production sign-in is
 * refused until real values are set.
 */
export function authConfigProblems() {
  const problems: string[] = [];
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 24) {
    problems.push("AUTH_SECRET is missing or shorter than 24 characters");
  }
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD === DEV_PASSWORD) {
    problems.push("ADMIN_PASSWORD is not set");
  }
  return problems;
}

function authBlocked() {
  return process.env.NODE_ENV === "production" && authConfigProblems().length > 0;
}

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken(username: string) {
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = Buffer.from(JSON.stringify({ u: username, exp: expires })).toString(
    "base64url",
  );
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string | null): { username: string } | null {
  if (!token || authBlocked()) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      u?: unknown;
      exp?: unknown;
    };
    if (typeof data.exp !== "number" || data.exp < Date.now()) return null;
    if (typeof data.u !== "string") return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export function checkCredentials(username: string, password: string) {
  if (authBlocked()) return false;
  const credentials = getCredentials();
  const userInput = Buffer.from(username);
  const userExpected = Buffer.from(credentials.username);
  const passInput = Buffer.from(password);
  const passExpected = Buffer.from(credentials.password);

  const userOk =
    userInput.length === userExpected.length && crypto.timingSafeEqual(userInput, userExpected);
  const passOk =
    passInput.length === passExpected.length && crypto.timingSafeEqual(passInput, passExpected);

  return userOk && passOk;
}

export async function getSession() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function isAuthenticated() {
  return (await getSession()) !== null;
}
