export default function AccountCreationForm () {
  return (
    <form className="flex flex-col items-center gap-6">
              <fieldset className="fieldset">
                <label className="label" htmlFor="nin">
                  Nin 
                </label>
                <input
                  type="text"
                  id="nin"
                  className="input"
                  placeholder="Nin"
                  required
                />
              </fieldset>
             
              <button className="btn btn-primary text-lg">Create Account</button>
            </form>
  )
}