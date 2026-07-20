import { useEffect } from "react";
import { useFormContext, useFormState } from "react-hook-form";

const Details = () => {
  const { register, control } = useFormContext();
  const { errors } = useFormState({ control });

  return (
    <div>
      <div className="w-full text-center">
        <h1 className="text-2xl lg:text-3xl">
          Provide your personal <br className="lg:hidden block" /> details
        </h1>
        <p className="font-light">Please fill the fields provided correctly</p>
      </div>
      <div className="w-full space-y-5">
        <div>
          <div className="flex flex-col gap-3">
            <label htmlFor="firstName">First name</label>
            <input
              type="text"
              id="firstName"
              placeholder="Enter your first name"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("firstName", {
                required: "Enter your first name",
                pattern: {
                  value: /^[A-Za-z]+$/,
                  message: "Letter  only",
                },
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters",
                },
                maxLength: {
                  value: 32,
                  message: "Maximum 32 characters",
                },
              })}
            />
          </div>
          <p className="text-red-400">{errors.firstName?.message}</p>
        </div>
        <div>
          <div className="flex flex-col gap-3">
            <label htmlFor="lastName">Last name</label>
            <input
              type="text"
              id="lastName"
              placeholder="Enter your last name"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("lastName", {
                required: "Enter your last name",
                pattern: {
                  value: /^[A-Za-z]+$/,
                  message: "Letter  only",
                },
              })}
            />
          </div>
          <p className="text-red-400">{errors.lastName?.message}</p>
        </div>
        <div>
          <div className="flex flex-col gap-3">
            <label htmlFor="username">Usename</label>
            <input
              type="text"
              id="username"
              placeholder="Enter usename"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("username", { required: "username is required" })}
            />
          </div>
          <p className="text-red-400">{errors.username?.message}</p>
        </div>
        <div>
          <div className="flex flex-col gap-3">
            <label htmlFor="email">Email Address</label>
            <input
              type="text"
              id="email"
              placeholder="name@example.com"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("email", {
                required: "email is required",
                validate: (value) => {
                  return value !== "admin@gmail.com" || "Use another email";
                },
              })}
            />
          </div>
          <p className="text-red-400">{errors.email?.message}</p>
        </div>
      </div>
    </div>
  );
};

export default Details;
