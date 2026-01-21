"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Redirection vers la nouvelle page de login
export default function AuthPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/auth/login");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Redirection...</p>
    </div>
  );
}