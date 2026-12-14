import { createHash } from "crypto";
import { cookies } from "next/headers";
import clientPromise from "@/lib/mongodb";

export async function hasAdminSession(): Promise<boolean> {
  const sessionToken = cookies().get("admin-session")?.value;
  if (!sessionToken) return false;

  const client = await clientPromise;
  const admin = await client
    .db()
    .collection("admins")
    .findOne(
      { sessionTokenHash: createHash("sha256").update(sessionToken).digest("hex") },
      { projection: { _id: 1 } },
    );

  return Boolean(admin);
}
