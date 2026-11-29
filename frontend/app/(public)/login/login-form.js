export default function LoginForm() {
  return (
    <form className="flex flex-col gap-6">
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

      <fieldset className="fieldset">
        <label className="label" htmlFor="password">
          Password
        </label>
        <input
          type="password"
          id="password"
          className="input w-full"
          placeholder="Password"
          required
        />
      </fieldset>

      <button className="btn btn-neutral text-lg">Login</button>
    </form>
  );
}
