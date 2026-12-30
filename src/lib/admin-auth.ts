import { NextRequest } from "next/server";
import { verifyAdminToken, AdminTokenPayload } from "./auth";

/**
 * Extracts and verifies the admin JWT from the request cookie.
 * Returns the decoded payload, or null if missing / invalid / expired.
 */
export async function getAdminFromRequest(
  req: NextRequest
): Promise<AdminTokenPayload | null> {
  const token = req.cookies.get("admin_token")?.value;
  if (!token) return null;
  try {
    return await verifyAdminToken(token);
  } catch {
    return null;
  }
}
