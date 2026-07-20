import React from "react";
import { useFormContext, useFormState } from "react-hook-form";

const Address = () => {
  const { register, contol } = useFormContext();
  const { errors } = useFormState({ contol });
  return (
    <div>
      <div className="text-center space-y-3">
        <h1 className="text-2xl">Residential Address</h1>
        <p>Please fill the field provided correctly</p>
      </div>
      <div className="space-y-3">
        <div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="streetAddress">Street Address</label>
            <input
              type="text"
              placeholder="Enter street address"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("address.streetAddress", {
                required: {
                  value: true,
                  message: "Street Address required",
                },
              })}
            />
          </div>
          <p className="mt-0.5 text-red-500">
            {errors.address?.streetAddress?.message}
          </p>
        </div>
        <div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="cityTown">City/Town</label>
            <input
              type="text"
              id="cityTown"
              placeholder="Enter city/town"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("address.cityTown", {
                required: {
                  value: true,
                  message: "City / Town required",
                },
                pattern : {
                   
                }
              })}
            />
          </div>
          <p className="mt-0.5 text-red-500">
            {errors.address?.cityTown?.message}
          </p>
        </div>
        <div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="State">State</label>
            <input
              type="text"
              id="state"
              placeholder="Enter State"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("address.state", {
                required: { value: true, message: "State required" },
              })}
            />
          </div>
          <p className="mt-0.5 text-red-500">
            {errors.address?.state?.message}
          </p>
        </div>
        <div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="localGovernmet">Local Government</label>
            <input
              type="text"
              id="localGovernment"
              placeholder="Local Government"
              className="bg-gray-200 p-4 rounded-2xl focus:outline-0 focus:ring-3 focus:ring-gray-400"
              {...register("address.localGovernment", {
                required: {
                  value: true,
                  message: "Local Government required",
                },
              })}
            />
          </div>
          <p className="mt-0.5 text-red-500">{errors.address?.localGovernment?.message}</p>
        </div>
      </div>
    </div>
  );
};

export default Address;
