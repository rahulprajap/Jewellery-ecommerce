import React from "react";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata = {
  title: "Create Account",
  description: "Join the Aurelia Fine Jewellery private client circle.",
};

export default function RegisterPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Create VIP Account" }]} className="mb-8" />
      <RegisterForm />
    </div>
  );
}
