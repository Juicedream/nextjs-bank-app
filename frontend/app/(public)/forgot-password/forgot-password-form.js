export default function ForgotPasswordForm() {
  return (
     <form className="flex flex-col gap-6 w-full">
      <fieldset className="fieldset">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="input w-full"
          placeholder="Email"
          required
        />
      </fieldset>

      <button className="btn btn-info text-lg">Submit</button>
    </form>
  )
}