
import Link from "next/link";
import { nigeriaStates } from "../../constants";
import NinForm from "./nin-form";

export default function CreateNin() {
  function handleSubmitForm(e) {
    e.preventDefault();
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
        <Link href="/" className="btn btn-info mb-6 text-base-200"> ← {" "} Back to Home</Link>
      <h1 className="text-3xl font-bold tracking-wide">
        Next Online Banking 🌏
      </h1>
      <p className="mt-2 text-primary text-lg tracking-wider">
        Create NIN with our bank
      </p>
      <div className="mt-4 min-w-3xl py-2 px-20 mx-8">
        <NinForm />
      </div>

      <div className="tracking-wider mt-8">
        <p>
          Made with ❤️ by the <b>next online banking team</b> &copy; 2026
        </p>
      </div>
    </div>
  );
}
