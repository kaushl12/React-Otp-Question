import React from "react";
import Button from "./Button";
import Input from "./Input";

function AgePage() {
  return (
    <>
      <div className="flex flex-col items-center  h-screen bg-blue-700">
        <div className="mt-12 mb-20">
          <h2 className="text-2xl text-cyan-300">
            Webinar<span className="text-2xl text-amber-50">.gg</span>
          </h2>
        </div>

        <h2 className="text-2xl text-amber-50 font-bold mt-15 mb-12">
          Verify Your Age
        </h2>

        <h5 className="text-sm  text-gray-400 font-medium mb-1">
          Please confirm your birth year.This data will not be stored.
        </h5>

        <div className="mt-3 mb-10">
          <Input type={"text"} placeholder={"Username"}/>
        </div>

        <Button disabled={true}>Sign-Up</Button>
      </div>
    </>
  );
}

export default AgePage;
