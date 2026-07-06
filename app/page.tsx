import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

/**
 * Root redirect — sends authenticated users into the editor, everyone
 * else to the sign-in page. The proxy already gates every protected
 * route, so this is purely a routing decision at the root.
 */
export default async function Home() {
  const { userId } = await auth();
  if (userId) {
    redirect("/editor");
  }
  redirect("/sign-in");
}
