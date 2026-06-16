import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { roleHomePath } from "@/lib/routes";

export default async function AuthRedirectPage() {
  const session = await getAuthSession();

  if (!session?.user.role) {
    redirect("/login");
  }

  redirect(roleHomePath[session.user.role]);
}
