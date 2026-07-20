import React from "react";
import { useWatch } from "react-hook-form";

const PasswordChecklist = ({ control }) => {
  const passwordValue = useWatch({
    control,
    name: "passwords.password",
    defaultValue: "",
  });
  const rules = [
    { label: "8+ Characters", test: passwordValue.length >= 8 },
    { label: "1+ Number", test: /\d/.test(passwordValue) },
    { label: "Uppercase Letter", test: /[A-Z]/.test(passwordValue) },
    {
      label: "Lowercase Letter",
      test: /[a-z]/.test(passwordValue),
    },
    // This matches ANY symbol/special character
    { label: "1+ Special character", test: /[^A-Za-z0-9]/.test(passwordValue) },
  ];

  return (
    <div className="w-full mt-3">
      <ul className="grid grid-cols-2 gap-y-3 place-items-center text-center">
        {rules.map((rule, index) => (
          <li key={index} className={`${rule.test ? "bg-green-100" : "bg-gray-100"} max-w-45 w-full text-green-${rule.test ? "400" : null} py-2 rounded-3xl transition-all duration-50 ease-in-out` }>
            {rule.label} {rule.test ? "✓" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordChecklist;
