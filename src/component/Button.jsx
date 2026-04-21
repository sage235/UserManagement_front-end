import React from "react";

function Button({ onClick, title, bgColor }) {
  return (
    <button
      onClick={onClick}
      className={`border p-2 ${bgColor} text-white cursor-pointer`}
    >
      {title}
    </button>
  );
}

export default Button;
