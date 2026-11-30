"use client";
import { createAccount } from "@/app/api/account.api";
import { verifyNin } from "@/app/api/nin.api";
import { createUserPassword } from "@/app/api/user.api";
import Loader from "@/app/components/loader";
import { useToast } from "@/app/context/toast-context";
import { getAge } from "@/app/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AccountCreationForm() {
  const [accountStage, setAccountStage] = useState("nin");
  const [ninNumber, setNinNumber] = useState("");
  const [userId, setUserId] = useState("");
  const [ninInfo, setNinInfo] = useState({});
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [proceed, setProceed] = useState(false);
  

  const router = useRouter();

  const { showToast } = useToast();
  const [isVerifyingNin, setIsVerifyingNin] = useState(false);
  const [isCreatingPassword, setIsCreatingPassword] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  async function handleVerifyNin(e) {
    e.preventDefault();
    setIsVerifyingNin(true);
    const nin = ninNumber.trim();
    try {
      const response = await verifyNin(nin);
      if (!response.success) {
        showToast(
          "error",
          response.error?.message ||
            response.error?.error ||
            "Unable to verify nin at the moment",
        );
        return;
      }
      showToast(
        "success",
        response.data?.message || "Nin verified successfully.",
      );
      const data = response.data?.data;
      const { nin: userNin, user } = data;
      setNinInfo(userNin);
      setUserId(user?._id);

      // If user does not have password hash
      if (!user?.passwordHash) {
        setAccountStage("create-password");
        return;
      }

      // If there is password for user
      setAccountStage("create-account");
    } catch (error) {
      showToast("error", "Something went wrong");
    } finally {
      setIsVerifyingNin(false);
    }
  }
  async function handleCreatePassword(e) {
    e.preventDefault();
    setIsCreatingPassword(true);
    if (confirmPassword.trim() !== password.trim()) {
      showToast("error", "Passwords do not match");
      setIsCreatingPassword(false);
      return;
    }
    try {
      const response = await createUserPassword(userId, password.trim());
      if (!response.success) {
        showToast(
          "error",
          response.error?.message || "Unable to create password at the moment",
        );
        console.log("Error creating password", response.error?.message);
        return;
      }

      showToast("Password created successfully");
      setPassword("");
      setConfirmPassword("");
      setAccountStage("create-account");
    } catch (error) {
      showToast("error", "Something went wrong");
      console.error(
        "Error occurred while creating password",
        error.message || error,
      );
    } finally {
      setIsCreatingPassword(false);
    }
  }
  async function handleAccountCreation(e) {
    e.preventDefault();
    setIsCreatingAccount(true);
    const nin = ninNumber.trim();
    try {
      const response = await createAccount(nin);
      if (!response.success) {
        showToast(
          "error",
          response.error?.message ||
            response.error?.error ||
            "Unable to create account at the moment",
        );
        return;
      }
      showToast(
        "success",
        response.data?.message || "Created successfully.",
      );
     
      setNinInfo({});
      setUserId("");
      setNinNumber("");
      setProceed(false);

      setAccountStage("nin")
      
      router.replace("/");

    } catch (error) {
      showToast("error", "Something went wrong");
    } finally {
      setIsCreatingAccount(false);
    }
  }
  
  return (
    <>
      {/* Verify Nin */}
      {accountStage === "nin" && (
        <form onSubmit={handleVerifyNin} className="flex flex-col gap-6">
          <fieldset className="fieldset">
            <label className="label" htmlFor="nin">
              Nin
            </label>
            <input
              type="text"
              id="nin"
              className="input w-full validator"
              placeholder="Nin"
              pattern="[0-9]*"
              value={ninNumber}
              maxLength={11}
              minLength={11}
              onChange={(e) => setNinNumber(e.target.value)}
              required
            />
            <p className="validator-hint">Must be 11 numbers</p>
          </fieldset>
          <button
            disabled={isVerifyingNin}
            type="submit"
            className="btn btn-warning text-lg"
          >
            {isVerifyingNin ? <Loader type="dots" /> : "Verify"}
          </button>
        </form>
      )}

      {/* Create Password */}
      {accountStage === "create-password" && (
        <form onSubmit={handleCreatePassword} className="mt-2">
          <fieldset className="fieldset">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="input w-full validator"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              placeholder="Password"
              required
            />
            <p className="validator-hint">
              Password must be at least 8 characters
            </p>
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="confirm-password">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirm-password"
              className="input w-full"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              required
            />
            <p className="validator-hint">
              Confirm password must be at least 8 characters
            </p>
            <button
              disabled={isCreatingPassword}
              className="btn btn-success mt-4"
            >
              {isCreatingPassword ? (
                <Loader type="infinity" />
              ) : (
                "Create Password"
              )}
            </button>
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
              - Kindly confirm every information below before proceeding to create the account
            </p>
            <p className="text-shadow-primary-content">
              - Your account is secure and further information will be advised
              to your email address
            </p>
            <p className="text-shadow-primary-content">
              - Do not share your credentials with anyone
            </p>
          </div>

          <form onSubmit={handleAccountCreation} className="grid grid-cols-3 gap-6 mt-3">
            <fieldset className="fieldset">
              <label className="label" htmlFor="nin">
                National Identification number (NIN)
              </label>
              <input
                type="text"
                id="nin"
                defaultValue={ninInfo?.nin || ""}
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
                defaultValue={ninInfo?.firstName || "-"}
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
                defaultValue={ninInfo?.middleName || "-"}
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
                defaultValue={ninInfo?.lastName || "-"}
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
                defaultValue={ninInfo?.email || "-"}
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
                defaultValue={ninInfo?.dateOfBirth ? getAge(ninInfo.dateOfBirth) : "-"}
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
                defaultValue={ninInfo?.dateOfBirth || "-"}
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
                defaultValue={ninInfo?.gender || "-"}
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
                defaultValue={ninInfo?.stateOfOrigin || "-"}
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
              <textarea
                type="text"
                id="home-address"
                className="textarea w-full"
                placeholder="Home address"
                defaultValue={ninInfo?.homeAddress || "-"}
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
                defaultValue={ninInfo?.phoneNumber || "-"}
                disabled
                required
              />
            </fieldset>
            <fieldset className="col-span-3">
              <label htmlFor="proceed" className="label">
                Check here to proceed for account creation
              </label>
                <input onChange={() => setProceed(!proceed)} id="proceed" type="checkbox" className="checkbox ml-4" />
            </fieldset>
           {!proceed && <button onClick={() => setAccountStage("nin")} className="btn btn-info text-primary text-lg col-span-3">
              Go back to NIN stage
            </button>}
           {proceed && <button disabled={isCreatingAccount} className="btn btn-primary text-lg col-span-3">
              {isCreatingAccount ? <Loader /> : "Create Account"}
            </button>}
          </form>
        </>
      )}
    </>
  );
}
