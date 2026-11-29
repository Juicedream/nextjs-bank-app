"use client";
import Link from "next/link";
import ResetPasswordForm from "./reset-password-form";
import { useSearchParams } from "next/navigation";

export default function ResetPassword() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const emailRegex = /^\S+@\S+\.\S+$/;

  const isEmailValid = email && emailRegex.test(email);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Link href="/" className="btn btn-info mb-6 text-base-200">
        {" "}
        ← Back to Home
      </Link>
      <h1 className="text-3xl font-bold tracking-wide">
        Next Online Banking 🌏
      </h1>
      {!isEmailValid ? (
        <p className="mt-2 text-error text-lg tracking-wider">
          Invalid request
        </p>
      ) : (
        <>
          <p className="mt-2 text-primary text-lg tracking-wider">
            Fill the information below to procced
          </p>
          <div className="mt-4 min-w-3xl py-2 px-20 mx-8">
            <ResetPasswordForm email={email} />
          </div>
        </>
      )}

      <div className="tracking-wider mt-8">
        <p>
          Made with ❤️ by the <b>next online banking team</b> &copy; 2026
        </p>
      </div>
    </div>
  );
}
