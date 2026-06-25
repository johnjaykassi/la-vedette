import { redirect } from "next/navigation";

export default function BlogSlug() {
  // Blog posts removed — redirect to contact page
  redirect("/contact");
}
