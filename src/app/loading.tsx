import React from "react";
import { CircularProgress } from "react-loader-spinner";

export default function loading() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <CircularProgress
        height="100"
        width="100"
        color="#4fa94d"
        ariaLabel="circular-progress-loading"
        wrapperStyle={{}}
        wrapperClass="wrapper-class"
        visible={true}
        strokeWidth={2}
        animationDuration={1}
      />
    </div>
  );
}
