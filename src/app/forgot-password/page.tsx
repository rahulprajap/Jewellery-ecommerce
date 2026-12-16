import React from "react";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata = {
  title: "Forgot Password",
  description: "Recover your Aurelia account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Forgot Password" }]} className="mb-8" />
      <ForgotPasswordForm />
    </div>
  );
}
