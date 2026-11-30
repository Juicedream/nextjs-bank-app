"use client";

import Loader from "@/app/components/loader";
import { nigeriaStates } from "@/app/constants";
import { useState } from "react";
import { createNin } from "@/app/api/nin.api";
import { useRouter } from "next/navigation";
import { useToast } from "@/app/context/toast-context";

export default function NinForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();
  const [ninData, setNinData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    gender: "",
    stateOfOrigin: "",
    dateOfBirth: "",
    homeAddress: "",
  });

  async function handleSubmitForm(e) {
    e.preventDefault();
    setIsLoading(true);

    const data = {
      firstName:
        ninData.firstName.trim().charAt(0).toUpperCase() +
        ninData.firstName.trim().slice(1).toLowerCase(),
      lastName:
        ninData.lastName.trim().charAt(0).toUpperCase() +
        ninData.lastName.trim().slice(1).toLowerCase(),
      email: ninData.email.trim().toLowerCase(),
      phoneNumber: ninData.phoneNumber.trim(),
      gender: ninData.gender.trim().toLowerCase(),
      stateOfOrigin: ninData.stateOfOrigin.trim().toLowerCase(),
      homeAddress: ninData.homeAddress.trim().toLowerCase(),
      dateOfBirth: ninData.dateOfBirth.trim().split("-").reverse().join("/"),
    };

    if (ninData.middleName) {
      data.middleName =
        ninData.middleName.trim().charAt(0).toUpperCase() +
        ninData.middleName.trim().slice(1).toLowerCase();
    }

    try {
      const response = await createNin(data);
      if (!response.success) {
        showToast(
          "error",
          response.error?.message || "Unable to create NIN. Please try again.",
        );

        console.error("Backend error", response.error);
        return;
      }

      showToast(
        "success",
        response.data?.message || "NIN created successfully!",
      );

      setNinData({
        firstName: "",
        middleName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        gender: "",
        stateOfOrigin: "",
        dateOfBirth: "",
        homeAddress: "",
      });

      router.replace("/");
      
    } catch (error) {
      console.error("Unexpected Error:", error);
      setToastData({
        type: "error",
        message: "Something went wrong. Please try again.",
        id: Date.now(),
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmitForm}
      className="grid md:grid-cols-3 items-center gap-6"
    >
      <fieldset className="fieldset">
        <label className="label" htmlFor="first-name">
          First Name *
        </label>
        <input
          type="text"
          id="first-name"
          value={ninData.firstName}
          onChange={(e) =>
            setNinData({ ...ninData, firstName: e.target.value })
          }
          className="input validator"
          placeholder="First Name"
          required
        />
        <p className="validator-hint hidden">Required</p>
      </fieldset>
      <fieldset className="fieldset">
        <label className="label" htmlFor="middle-name">
          Middle Name{" "}
        </label>
        <input
          type="text"
          id="middle-name"
          value={ninData.middleName}
          onChange={(e) =>
            setNinData({ ...ninData, middleName: e.target.value })
          }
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
          className="input validator"
          placeholder="Last Name"
          value={ninData.lastName}
          onChange={(e) => setNinData({ ...ninData, lastName: e.target.value })}
          required
        />
        <p className="validator-hint hidden">Required</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="email">
          Email *
        </label>
        <input
          type="email"
          id="email"
          className="input validator"
          placeholder="Email address"
          value={ninData.email}
          onChange={(e) => setNinData({ ...ninData, email: e.target.value })}
          required
        />
        <p className="validator-hint hidden">Must be a valid email</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="gender">
          Gender *
        </label>
        <select
          id="gender"
          className="select validator"
          value={ninData.gender}
          onChange={(e) => setNinData({ ...ninData, gender: e.target.value })}
          required
        >
          <option disabled>Select one</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <p className="validator-hint hidden">Required</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="phone-number">
          Phone Number *
        </label>
        <input
          type="tel"
          id="phone-number"
          className="input validator tabular-nums"
          placeholder="Phone Number"
          value={ninData.phoneNumber}
          onChange={(e) =>
            setNinData({ ...ninData, phoneNumber: e.target.value })
          }
          required
          pattern="[0-9]*"
          minLength={11}
          maxLength={11}
          title="Must be 11 digits"
        />
        <p className="validator-hint hidden">Must be 11 digits</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="state-of-origin">
          State of Origin *
        </label>
        <select
          id="state-of-origin"
          className="select validator"
          value={ninData.stateOfOrigin}
          onChange={(e) =>
            setNinData({ ...ninData, stateOfOrigin: e.target.value })
          }
          required
        >
          <option disabled>Select one</option>
          {nigeriaStates.map((state) => (
            <option key={state} value={state}>
              {state.charAt(0).toUpperCase() + state.slice(1)}
            </option>
          ))}
        </select>
        <p className="validator-hint hidden">Required</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="date-of-birth">
          Date of Birth *
        </label>
        <input
          type="date"
          id="date-of-birth"
          className="input validator"
          value={ninData.dateOfBirth}
          onChange={(e) =>
            setNinData({ ...ninData, dateOfBirth: e.target.value })
          }
          placeholder="Date of Birth"
          required
        />
        <p className="validator-hint hidden">Required</p>
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" htmlFor="home-address">
          Home Address *
        </label>
        <textarea
          className="textarea h-24 validator"
          id="home-address"
          placeholder="Home Address"
          value={ninData.homeAddress}
          onChange={(e) =>
            setNinData({ ...ninData, homeAddress: e.target.value })
          }
          required
        />
        <p className="validator-hint hidden">Required</p>
      </fieldset>

      <button
        disabled={isLoading}
        type="submit"
        className="btn btn-success col-span-3 text-lg"
      >
        {isLoading ? <Loader /> : "Create NIN"}
      </button>
    </form>
  );
}
