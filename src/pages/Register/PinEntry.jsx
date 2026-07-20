import { Controller, useFormContext } from "react-hook-form";

const PinEntry = () => {
  const { register, getValues, control } = useFormContext();
  return (
    <div>
      <div className="mt-25 text-center space-y-4">
        <h2 className="text-2xl ">Verify Phone Number</h2>
        <p>
          Enter six digit code sent to 090xxxxx89 to
          <br className="lg:hidden" />
          verify Skollen account
        </p>
      </div>
      <div className="mt-10 flex justify-center ">
        <label className="sr-only">Enter Pin</label>

        <Controller
          name="pins"
          control={control}
          rules={{
            required: "Pin is required",
            validate: (val) => {
              return val.length === 4 || "PIN must be four digits";
            },
          }}
          render={({ field }) => {
            const updateInput = (event, index) => {
              const currentBtn = event.currentTarget;
              const value = currentBtn.value;
              if (!/^\d?$/.test(value)) return;
              const pin = field.value.split("");
              pin[index] = value;
              field.onChange(pin.join(""));
              //Next btn
              if (pin[index] !== "") {
                currentBtn.nextElementSibling?.focus();
              }
            };
            const previousBtn = (e, index) => {
              const backbtn = e.currentTarget;
              if (e.key === "Backspace") {
                const pin = field.value.split("");
                pin[index] = "";
                field.onChange(pin.join(""));
                if (!field.value[index]) {
                  backbtn.previousElementSibling?.focus();
                }
              }
            };
            return (
              <>
                {[1, 2, 3, 4].map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    id={`pin-${index}`}
                    value={field.value[index] || ""}
                    maxLength={1}
                    onChange={(event) => {
                      updateInput(event, index);
                    }}
                    onKeyDown={(e) => {
                      previousBtn(e, index);
                    }}
                    className="size-18 ml-4 text-4xl text-center ring-2 focus:ring-blue-500 outline-0 rounded-2xl font-sans"
                  />
                ))}
              </>
            );
          }}
        />
      </div>
    </div>
  );
};

export default PinEntry;
