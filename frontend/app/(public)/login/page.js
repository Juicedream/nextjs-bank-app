import Link from "next/link";
import LoginForm from "./login-form";


export default function Login() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
        <Link href="/" className="btn btn-info mb-6 text-base-200"> ← {" "} Back to Home</Link>
      <h1 className="text-3xl font-bold tracking-wide">
        Next Online Banking 🌏
      </h1>
      <p className="mt-2 text-primary text-lg tracking-wider">
        Welcome back, we have been waiting for you
      </p>
      <div className="mt-4 min-w-3xl py-2 px-20 mx-8">
        <LoginForm />
      </div>

      <div className="tracking-wider mt-8">
        <p>
          Made with ❤️ by the <b>next online banking team</b> &copy; 2026
        </p>
      </div>
    </div>
  )
}