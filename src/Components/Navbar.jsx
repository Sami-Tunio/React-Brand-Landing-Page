import React from "react";
import Button from "./Button";

const Navbar = () => {
  return (
    <>
      <nav className="flex justify-between bg-gray-300 py-3 px-4">
        <div>
          <img src="../public/images/brand_logo.png" alt="" />
        </div>
        <ul className="flex mx-5 w-120 justify-between text-xl">
          <li>Menu</li>
          <li>Location</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <Button props="Login" className="py-2 bg-red-600 px-8 rounded" />
      </nav>
    </>
  );
};

export default Navbar;
