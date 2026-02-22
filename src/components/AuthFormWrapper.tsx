"use client";

import dynamic from "next/dynamic";

const AuthForm = dynamic(() => import("@/components/AuthForm"), { ssr: false });

export function AuthFormWrapper({ type }: { type: "sign-in" | "sign-up" }) {
  return <AuthForm type={type} />;
}
