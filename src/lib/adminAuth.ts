import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "pp_admin_session";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "paliwal123";

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === "authenticated";
}
