import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/actions/auth.action";
import { SignOutButton } from "@/components/SignOutButton";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isUserAuthenticated = await isAuthenticated();
  if (!isUserAuthenticated) redirect("/sign-in");

  return (
    <div className="root-layout">
      <header className="flex items-center justify-between mb-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary-200">PrepWise</span>
        </Link>
        <SignOutButton />
      </header>
      {children}
    </div>
  );
}
