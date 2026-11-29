import { nigeriaStates } from "@/app/constants"

export default function NinForm() {
  return (
     <form className="grid md:grid-cols-3 items-center gap-6">
          <fieldset className="fieldset">
            <label className="label" htmlFor="first-name">
              First Name *
            </label>
            <input
              type="text"
              id="first-name"
              className="input"
              placeholder="First Name"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="middle-name">
              Middle Name{" "}
            </label>
            <input
              type="text"
              id="middle-name"
              className="input"
              placeholder="Middle Name"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="last-name">
              Last Name *
            </label>
            <input
              type="text"
              id="last-name"
              className="input"
              placeholder="Last Name"
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="email">
              Email *
            </label>
            <input
              type="email"
              id="email"
              className="input"
              placeholder="Email address"
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="gender">
              Gender *
            </label>
            <select
              id="gender"
              defaultValue="Select one"
              className="select"
              required
            >
              <option disabled={true}>Select one</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="phone-number">
              Phone Number *
            </label>
            <input
              type="text"
              id="phone-number"
              className="input"
              placeholder="Phone Number"
              required
            />
          </fieldset>

           <fieldset className="fieldset">
            <label className="label" htmlFor="state-of-origin">
              State of Origin *
            </label>
            <select
              id="state-of-origin"
              defaultValue="Select one"
              className="select"
              required
            >
              <option disabled={true}>Select one</option>
              {nigeriaStates.map((state) => (
                <option key={state} value={state}>{state.charAt(0).toUpperCase() + state.slice(1)}</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="date-of-birth">
              Date of Birth *
            </label>
            <input
              type="date"
              id="date-of-birth"
              className="input"
              placeholder="Date of Birth"
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="home-address">Home Address *</label>
            <textarea className="textarea h-24" id="home-address" placeholder="Home Address" required />
          </fieldset>

          <button className="btn btn-success col-span-3 text-lg">Create NIN</button>
        </form>
  )
}