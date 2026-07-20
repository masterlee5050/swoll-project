import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { useFormContext, useFormState } from "react-hook-form";
import PasswordChecklist from "../../components/PasswordChecklist";

const Password = () => {
  const { register, control, getValues,trigger } = useFormContext();
  const { errors } = useFormState({ control });
  const [show, setShow] = useState({
    password: false,
    confirmPassword: false,
  });
  const toggleIcon = (field) => {
    setShow((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  return (
    <>
      <div className="w-full text-center space-y-4">
        <h1 className="text-3xl">Create Password</h1>
        <p>Set a password for your security</p>
      </div>
      <div className="mt-8 space-y-4">
        <div>
          <div className="flex flex-col gap-3 relative">
            <label htmlFor="password">Password</label>
            <input
              type={show.password ? "text" : "password"}
              id="password"
              placeholder="Enter password"
              {...register("passwords.password", {
                required: "Password required",
                onChange: () => {
                  const Cpassword = getValues("passwords.confirmPassword");
                  if (Cpassword) {
                    trigger("passwords.confirmPassword");
                  }
                },
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters",
                },
                maxLength: {
                  value: 32,
                  message: "Maximum 32 characters",
                },
                pattern:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              })}
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400 relative"
            />
            <button
              className="absolute right-4 bottom-4"
              type="button"
              onClick={() => toggleIcon("password")}
            >
              {show.password ? (
                <Eye className="text-gray-600" />
              ) : (
                <EyeOff className="text-gray-600" />
              )}
            </button>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-3 relative">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type={show.confirmPassword ? "text" : "password"}
              id="confirmPassword"
              {...register("passwords.confirmPassword", {
                required: "Confirm password",
                validate: (value) =>
                  value === getValues("passwords.password") ||
                  "Password do not match",
              })}
              placeholder="Confirm password"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400 relative"
            />
            <button
              className="absolute right-4 bottom-4"
              type="button"
              onClick={() => toggleIcon("confirmPassword")}
            >
              {show.confirmPassword ? (
                <Eye className="text-gray-600" />
              ) : (
                <EyeOff className="text-gray-600" />
              )}
            </button>
          </div>
          <p className="text-red-400">
            {errors.passwords?.confirmPassword?.message}
          </p>
        </div>
      </div>
      <PasswordChecklist control = {control}/>
    </>
  );
};

export default Password;
