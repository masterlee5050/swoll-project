import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import Details from "./Details";
import { Link } from "react-router-dom";
import Address from "./Address";
import Password from "./Password";
import { DevTool } from "@hookform/devtools";
import PinEntry from "./PinEntry";
const steps = [
  {
    component: Details,
    fields: ["firstName", "lastName", "username", "email"],
  },
  {
    component: Password,
    fields: ["passwords.password", "passwords.confirmPassword"],
  },
  {
    component: Address,
    fields: [
      "address.streetAddress",
      "address.cityTown",
      "address.state",
      "address.localGovernment",
    ],
  },
  {
    component: PinEntry,
    fields: "pin",
  },
];
const SignUp = () => {
  const [step, setSteps] = useState(3);
  const methods = useForm({
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      passwords: { password: "", confirmPassword: "" },
      address: {
        streetAddress: "",
        cityTown: "",
        state: "",
        localGovernment: "",
      },
      pins: "",
    },
  });
  const {
    formState: { isDirty, isValid },
  } = methods;
  const { handleSubmit, trigger, control} = methods;
  const isLast = step === steps.length - 1;
  const fieldsToValidate = steps[step].fields;
  const CurrentPage = steps[step].component;
  const handleNext = async () => {
    if (isLast) return;
    const isValid = await trigger(fieldsToValidate);
    if (!isValid) return;
    setSteps((prev) => prev + 1);
  };
  const onSubmit = (data) => {
    console.log("submited", data);
  };
  return (
    <div className="bg-amber-500 w-full min-h-screen flex lg:justify-end lg:items-center overflow-hidden relative">
      <div className="bg-white max-w-225 w-full min-h-screen lg:min-h-0 lg:h-[99vh] lg:mr-3 lg:rounded-2xl relative">
        <section className="border-2 absolute w-15 h-15 right-8 top-10 flex justify-center items-center rounded-full">
          <span className="text-mdfont-mono">{`${step + 1} / ${steps.length}`}</span>
        </section>
        <div className="my-10 px-6 lg:px-14">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <CurrentPage />
              <div className="w-full space-y-5">
                {!isLast && (
                  <button
                    className="w-full bg-primary p-3 text-xl text-white tracking-wide rounded-2xl mt-10 disabled:bg-black/80"
                    type="button"
                    onClick={handleNext}
                    disabled={!isDirty}
                  >
                    Continue
                  </button>
                )}
                {isLast && (
                  <button
                    className="w-full bg-primary p-3 text-xl text-white tracking-wide rounded-2xl mt-10 disabled:bg-black/80 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={!isValid}
                  >
                    Submit
                  </button>
                )}
                <p className="text-center space-x-1">
                  <span>Have an account?</span>
                  <Link to="/" className="text-primary font-mono">
                    Sign Up
                  </Link>
                </p>
              </div>
            </form>
            {import.meta.env.DEV && <DevTool control={control} />}
          </FormProvider>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
