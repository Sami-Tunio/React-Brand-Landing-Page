import React from "react";
import Button from "./Button";

const Hero = () => {
  return (
    <>
      <main className="flex">
        <div className="">
          <h1 className="w-150 text-6xl px-30 pt-20 font-bold ">
            YOUR FEET DESERVE THE BEST
          </h1>
          <p className="text-l mt-5 px-30 ">
            Lorem ipsum dolor sit amet consectetur adipisicing <br /> elit. Modi
            odio nihil, excepturi ducimus est quos! <br /> Lorem ipsum dolor sit
            amet consectetur adipisicing elit. <br /> Facere libero eius
            voluptate iure quo.
          </p>
          <Button
            props="Shop Now"
            className="py-2 bg-red-600 px-5 rounded ml-30"
          />
          <Button
            props="Category"
            className="py-2 border-2 px-5 rounded ml-5 mt-3"
          />
          {/* <button className="py-2 bg-red-600 px-5 rounded ml-30">Shop Now </button> */}
          {/* <button className="py-2 border-2 px-5 rounded ml-5 mt-3">Category</button> */}
          <p className="text-sm pl-30 mt-3">Also Available on </p>
          <div className="flex pl-30 mt-2 gap-3">
            <img src="../public/images/flipkart.png" alt="" />
            <img src="../public/images/amazon.png" alt="" />
          </div>
        </div>
        <div className="ml-20">
          <img src="../public/images/shoe_image.png" alt="" />
        </div>
      </main>
    </>
  );
};

export default Hero;
