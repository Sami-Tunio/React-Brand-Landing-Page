import React from "react";

const Button = ({ props, className }) => {
  return (
    <>
      <button className={`${className}`}>{props}</button>
    </>
  );
};

export default Button;
