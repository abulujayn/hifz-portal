import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserById } from "@/features/demo-store/queries";
import type { User, UserRole } from "@/types/domain";

const SESSION_COOKIE = "hifz_portal_session";

export async function getSessionUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIE)?.value;

  if (!userId) {
    return null;
  }

  return getUserById(userId) ?? null;
}

export async function requireUser() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireRole(role: UserRole) {
  const user = await requireUser();

  if (user.role !== role) {
    redirect(user.role === "teacher" ? "/teacher" : user.role === "parent" ? "/parent" : "/");
  }

  return user;
}

export async function setSession(user: User) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, user.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
