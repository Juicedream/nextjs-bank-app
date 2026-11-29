"use client";
import { useState } from "react";
export default function AccountCreationForm() {
  const [accountStage, setAccountStage] = useState("nin");
  return (
    <>
    {/* Nin */}
      {accountStage === "nin" && (
        <form className="flex flex-col gap-6">
          <fieldset className="fieldset">
            <label className="label" htmlFor="nin">
              Nin
            </label>
            <input
              type="text"
              id="nin"
              className="input w-full"
              placeholder="Nin"
              required
            />
          </fieldset>

          <button className="btn btn-warning text-lg">Verify</button>
        </form>
      )}

      {/* Create Password */}
      {accountStage === "create-password" && (
        <form className="mt-2">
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
            <button className="btn btn-success mt-4">Create Password</button>
          </fieldset>
        </form>
      )}

      {/* Create account */}
      {accountStage === "create-account" && (
        <>
          <div className="card px-4 w-full py-4 bg-info/30 rounded mt-2">
            <p className="text-shadow-primary-content">
              - The account will be created with the information below gotten
              from the nin
            </p>
            <p className="text-shadow-primary-content">
              - Do not share your credentials with anyone
            </p>
            <p className="text-shadow-primary-content">
              - Your account is secure and further information will be advised
              to your email address
            </p>
          </div>

          <form className="grid grid-cols-3 gap-6 mt-3">
            <fieldset className="fieldset">
              <label className="label" htmlFor="nin">
                National Identification number (NIN)
              </label>
              <input
                type="text"
                id="nin"
                className="input w-full"
                placeholder="NIN"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="first-name">
                First Name
              </label>
              <input
                type="text"
                id="first-name"
                className="input w-full"
                placeholder="First Name"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="middle-name">
                Middle Name
              </label>
              <input
                type="text"
                id="middle-name"
                className="input w-full"
                placeholder="Middle Name"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="last-name">
                Last Name
              </label>
              <input
                type="text"
                id="last-name"
                className="input w-full"
                placeholder="Last Name"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="email">
                Email
              </label>
              <input
                type="text"
                id="email"
                className="input w-full"
                placeholder="Email"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="age">
                Age
              </label>
              <input
                type="text"
                id="age"
                className="input w-full"
                placeholder="Age"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="date-of-birth">
                Date of birth
              </label>
              <input
                type="text"
                id="date-of-birth"
                className="input w-full"
                placeholder="Date of birth"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="gender">
                Gender
              </label>
              <input
                type="text"
                id="gender"
                className="input w-full"
                placeholder="Gender"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="state-of -origin">
                State of origin
              </label>
              <input
                type="text"
                id="state-of-origin"
                className="input w-full"
                placeholder="State of origin"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="country">
                Country
              </label>
              <input
                type="text"
                id="country"
                className="input w-full"
                defaultValue="Nigeria"
                placeholder="Country"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="home-address">
                Home address
              </label>
              <input
                type="text"
                id="home-address"
                className="input w-full"
                placeholder="Home address"
                disabled
                required
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="phone-number">
                Phone number
              </label>
              <input
                type="text"
                id="phone-number"
                className="input w-full"
                placeholder="Phone number"
                disabled
                required
              />
            </fieldset>
            <button className="btn btn-primary text-lg col-span-3">
              Create Account
            </button>
          </form>
        </>
      )}
    </>
  );
}
