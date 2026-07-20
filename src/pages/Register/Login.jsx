import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
const Login = () => {
  const [show, setShow] = useState(true);
  const {
    register,
    formState: { errors },
  } = useForm({
    mode: "all",
  });
  const togglePass = () => {
    setShow((prev) => !prev);
  };
  return (
    <div className="w-full min-h-screen bg-gray-100 flex lg:justify-end lg:items-center overflow-hidden">
      <div className="w-full">
        <div className="w-full max-w-220 bg-white min-h-screen lg:min-h-0 lg:h-[95vh] ml-auto lg:rounded-4xl lg:px-14 lg:py-4 px-6 py-6">
          <div className="my-10 space-y-10">
            <div className="w-full space-y-3">
              <h1 className="text-center text-3xl newFont">
                Login in to Skoollen
              </h1>
              <p className="text-center">
                Enter your email address and password to securely log in to your{" "}
                <br className="lg:block hidden" /> Skoollen account.
              </p>
            </div>
            {/* form area  */}
            <form className="flex flex-col space-y-6 lg:p-4">
              <div className="flex flex-col gap-2">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="bg-gray-200 w-full p-4 rounded-xl focus:outline-0 focus:border-0"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
                <p className="animate-bounce text-red-500">{errors.email?.message}</p>
              </div>
              <div className="flex flex-col gap-2 relative">
                <label>Password</label>
                  <input
                    type={show ? "password" : "text"}
                    placeholder="Enter password"
                    className="bg-gray-200 w-full p-4 rounded-xl focus:outline-0 focus:border-0 relative"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <button
                    type="button"
                    className="absolute top-13 right-4"
                    onClick={togglePass}
                  >
                    {show ? <EyeOff size={18}/> : <Eye size={18} />}
                  </button>
                  <p className="text-red-500">{errors.password?.message}</p>
     
                <div className="ml-auto w-45">
                  <span>Forgot Password?</span>
                  <Link
                    to="/auth/reset"
                    className="text-primary text-[1.1rem] font-mono ml-1"
                  >
                    Reset
                  </Link>
                </div>
              </div>

              <div className="bg-primary w-full p-4 text-center rounded-2xl transition-all duration-200 ease-in-out hover:bg-black/80 disabled:bg-black">
                <button className="w-full text-white text-lg font-mono font-bold tracking-wide ">
                  Continue
                </button>
              </div>
              <div className="w-full flex justify-center">
                <span className="font-light">New User?</span>
                <Link
                  to="/auth/getstarted"
                  className="text-primary ml-1 font-bold"
                >
                  Sign Up
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
