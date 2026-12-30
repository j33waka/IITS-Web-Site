import { redirect } from "next/navigation";

/** /admin → redirect to /admin/posts */
export default function AdminRoot() {
  redirect("/admin/posts");
}
