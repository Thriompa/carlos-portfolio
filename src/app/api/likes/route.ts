import { createHash, randomUUID } from "node:crypto";
import { Redis } from "@upstash/redis";
import { type NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const COOKIE_NAME = "carlos-portfolio-like-device";
const LIKES_KEY = "carlos:portfolio:likes:v1";
const LIKERS_KEY = "carlos:portfolio:likers:v1";

let redisClient: Redis | null = null;

function getRedis() {
  if (redisClient) return redisClient;

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    throw new Error("Like storage is not configured");
  }

  redisClient = new Redis({ url, token });
  return redisClient;
}

function deviceHash(deviceId: string) {
  return createHash("sha256").update(deviceId).digest("hex");
}

function applyDeviceCookie(response: NextResponse, deviceId: string) {
  response.cookies.set(COOKIE_NAME, deviceId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
}

function jsonResponse(data: { likes: number; liked: boolean }) {
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: NextRequest) {
  try {
    const redis = getRedis();
    const existingDeviceId = request.cookies.get(COOKIE_NAME)?.value;
    const deviceId = existingDeviceId ?? randomUUID();

    const [storedLikes, liked] = await Promise.all([
      redis.get<number>(LIKES_KEY),
      redis.sismember(LIKERS_KEY, deviceHash(deviceId)),
    ]);

    const response = jsonResponse({
      likes: Math.max(0, Number(storedLikes ?? 0)),
      liked: Boolean(liked),
    });

    if (!existingDeviceId) applyDeviceCookie(response, deviceId);
    return response;
  } catch (error) {
    console.error("Unable to load website likes", error);
    return NextResponse.json(
      { error: "Likes are temporarily unavailable" },
      { status: 503 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const redis = getRedis();
    const existingDeviceId = request.cookies.get(COOKIE_NAME)?.value;
    const deviceId = existingDeviceId ?? randomUUID();
    const wasAdded = await redis.sadd(LIKERS_KEY, deviceHash(deviceId));
    const likes = wasAdded
      ? await redis.incr(LIKES_KEY)
      : Number((await redis.get<number>(LIKES_KEY)) ?? 0);

    const response = jsonResponse({
      likes: Math.max(0, Number(likes)),
      liked: true,
    });

    if (!existingDeviceId) applyDeviceCookie(response, deviceId);
    return response;
  } catch (error) {
    console.error("Unable to update website likes", error);
    return NextResponse.json(
      { error: "Your like could not be saved" },
      { status: 503 },
    );
  }
}
