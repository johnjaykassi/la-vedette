import { redirect } from "next/navigation";

export default function Blog() {
  // Blog has been removed — redirect to contact page
  redirect("/contact");
}
