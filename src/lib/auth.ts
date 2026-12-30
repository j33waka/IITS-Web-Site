import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set");
  return new TextEncoder().encode(secret);
};

export interface AdminTokenPayload extends JWTPayload {
  userId: string;
  email: string;
}

/**
 * Signs a JWT with a 1-day expiry. Works in both Node.js and Edge Runtime.
 */
export async function signAdminToken(
  payload: Pick<AdminTokenPayload, "userId" | "email">
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(getSecret());
}

/**
 * Verifies a JWT and returns the decoded payload.
 * Throws if the token is invalid or expired.
 */
export async function verifyAdminToken(
  token: string
): Promise<AdminTokenPayload> {
  const { payload } = await jwtVerify(token, getSecret());
  return payload as AdminTokenPayload;
}
