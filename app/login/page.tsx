"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      await loginUser({
        displayName,
        password,
      });

      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Unable to login right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <div className="mx-auto max-w-xl rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
            <div className="inline-flex rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
              Sign in
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
              Return to your safe space
            </h1>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Continue where you left off and access your dashboard, journals, conversations,
              and support tools.
            </p>

            <div className="mt-8 space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium">Display name</label>
                <Input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="anonymous_user"
                  className="h-12 rounded-2xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="h-12 rounded-2xl"
                />
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              )}

              <Button
                onClick={handleLogin}
                disabled={loading}
                className="h-12 w-full rounded-full"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}