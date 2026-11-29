export default function ResetPasswordForm() {
  return (
     <form className="flex flex-col items-center gap-6">
      <fieldset className="fieldset">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="input"
          placeholder="Email"
          required
        />
      </fieldset>

      <button className="btn btn-info text-lg">Reset</button>
    </form>
  )
}