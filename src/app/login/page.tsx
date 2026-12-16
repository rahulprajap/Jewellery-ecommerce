import React from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your Aurelia Fine Jewellery account.",
};

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Sign In" }]} className="mb-8" />
      <LoginForm />
    </div>
  );
}
