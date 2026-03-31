"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShieldCheck, Sparkles, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageContainer from "./PageContainer";
import { getToken } from "@/lib/storage";
import { logoutUser } from "@/lib/auth";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Onboarding", href: "/onboarding" },
  { label: "Assessment", href: "/assessment" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Chat", href: "/chat" },
  { label: "Journal", href: "/journal" },
  { label: "Resources", href: "/resources" },
  { label: "Forum", href: "/forum" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setMounted(true);
    setHasToken(!!getToken());
  }, [pathname]);

  const handleLogout = () => {
    logoutUser();
    setHasToken(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/60 backdrop-blur-xl">
      <PageContainer className="flex h-18 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary soft-shadow">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight md:text-base">
              MindGuard AI
            </h1>
            <p className="text-xs text-muted-foreground">
              Ethical AI mental wellness support
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {!mounted ? (
            <>
              <Button variant="ghost" className="hidden rounded-full md:inline-flex" disabled>
                Loading
              </Button>
              <Button className="rounded-full px-5" disabled>
                <Sparkles className="mr-2 h-4 w-4" />
                Please wait
              </Button>
            </>
          ) : hasToken ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="hidden rounded-full md:inline-flex">
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" className="rounded-full px-5" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden rounded-full md:inline-flex">
                  Sign In
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button className="rounded-full px-5">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </PageContainer>
    </header>
  );
}