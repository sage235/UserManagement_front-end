import React, { useState } from "react";
import Button from "./Button";

function Counter() {
  const [value, setValue] = useState(0);
  const handleClick = () => {
    setValue(value + 1);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-200">
      <section className="border  p-2 flex flex-col gap-4 bg-white">
        <input value={value} className=" text-center outline-none" readOnly />
        <Button
          onClick={handleClick}
          title="Click me!"
          bgColor="bg-[#1b3058]"
        />
      </section>
    </div>
  );
}

export default Counter;
