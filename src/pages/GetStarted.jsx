import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, School, ChevronRight, Check } from "lucide-react";
import parent from "../assets/parent.png";
const GetStarted = () => {
  const [checkopen, setCheckOpen] = useState([false, false, false]);
  const signUpPage = ["learner", "parent", "tutor"];
  const toggleBtn = (index) => {
    setCheckOpen((prev) => prev.map((_, i) => i === index));
  };
  const isValid = checkopen.some((value) => value === true);
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen bg-gray-100 flex lg:justify-end lg:items-center overflow-hidden">
      <div className="w-full">
        <div className="w-full max-w-220 bg-white min-h-screen lg:min-h-0 lg:h-[95vh] ml-auto lg:rounded-4xl lg:px-14 lg:py-4 px-6 py-6">
          <div className="my-12 flex flex-col justify-center items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-semibold font-sans">
              What type of User are you?
            </h1>
            <p>Kindly pick what type of skoollen user you are.</p>
          </div>
          <div className="w-full flex lg:flex-row lg:justify-center flex-col gap-6">
            <div
              className="bg-gray-100 flex justify-between items-center gap-6 p-8  rounded-2xl"
              onClick={() => toggleBtn(0)}
            >
              <div className="flex items-center gap-2">
                <div className="bg-primary w-16 h-16 flex justify-center items-center rounded-3xl">
                  <GraduationCap className="text-white size-10" />
                </div>
                <span className="text-lg">Learner</span>
              </div>
              <div
                className={`transition-transform duration-500 ease-in-out ${checkopen[0] ? "rotate-360" : "rotate-0"}`}
              >
                {checkopen[0] === true ? <Check /> : <ChevronRight />}
              </div>
            </div>
            <div
              className="bg-gray-100 flex justify-between items-center gap-6 p-8 rounded-2xl"
              onClick={() => toggleBtn(1)}
            >
              <div className="flex items-center gap-2">
                <div className="bg-primary w-16 h-16 flex justify-center items-center rounded-3xl">
                  <img
                    src={parent}
                    alt="parent"
                    className="size-10 bg-white rounded-full"
                  />
                </div>
                <span>Parent</span>
              </div>
              <div
                className={`transition-transform duration-500 ease-in-out ${checkopen[1] ? "rotate-360" : "rotate-0"}`}
              >
                {checkopen[1] === true ? <Check /> : <ChevronRight />}
              </div>
            </div>
            <div
              className="bg-gray-100  flex justify-between items-center gap-6 p-8 rounded-2xl"
              onClick={() => toggleBtn(2)}
            >
              <div className="flex items-center gap-2">
                <div className="bg-secondary w-16 h-16 flex justify-center items-center rounded-3xl">
                  <School className="size-10 " />
                </div>
                <span>Tutor</span>
              </div>
              <div
                className={`transition-transform duration-500 ease-in-out ${checkopen[2] ? "rotate-360" : "rotate-0"}`}
              >
                {checkopen[2] === true ? <Check /> : <ChevronRight />}
              </div>
            </div>
          </div>
          <button
            className="bg-primary w-full p-4 mt-8 rounded-2xl font-medium tracking-wide text-white text-xl disabled:bg-black/50"
            disabled={!isValid}
            onClick={() => {
              signUpPage.map((value, index) => {
                if (checkopen[index] === true) {
                  navigate(`/auth/${value}`);
                }
              });
            }}
          >
            Continue
          </button>
          <p className="mt-6 text-center">
            Already an account?
            <Link to="signin" className="ml-1 text-primary font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
