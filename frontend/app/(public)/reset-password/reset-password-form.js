"use client";
export default function ResetPasswordForm({ email }) {
  return (
    <form className="flex flex-col gap-6">
      <fieldset className="fieldset">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          type="email"
          id="email"
          defaultValue={email}
          disabled
          className="input w-full"
          placeholder="Email"
          required
        />
      </fieldset>
      <fieldset className="fieldset w-full flex flex-col items-center">
        <label className="label">OTP Code</label>
        <label className="otp">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <input
            type="text"
            autoComplete="one-time-code"
            inputMode="numeric"
            maxLength={6}
            pattern="[0-9]{6}"
            required
          />
        </label>
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="password">
          Password
        </label>
        <input
          type="text"
          id="password"    
          className="input w-full"
          placeholder="Password"
          required
        />
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="confirm-password">
          Confirm Password
        </label>
        <input
          type="text"
          id="confirm-password"    
          className="input w-full"
          placeholder="Confirm Password"
          required
        />
      </fieldset>
      <button className="btn btn-info text-lg">Reset</button>
    </form>
  );
}
