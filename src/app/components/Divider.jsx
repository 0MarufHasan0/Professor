import React from "react";

export default function Divider() {
  return (
    <div className="relative h-64 w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full opacity-50">
        <svg 
          preserveAspectRatio="none" 
          viewBox="0 0 100 20" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path 
            d="M0,10 Q2.5,0 5,10 T10,10 T15,10 T20,10 T25,10 T30,10 T35,10 T40,10 T45,10 T50,10 T55,10 T60,10 T65,10 T70,10 T75,10 T80,10 T85,10 T90,10 T95,10 T100,10" 
            fill="none" 
            stroke="#bf00ff" 
            strokeDasharray="2,2" 
            strokeWidth="0.5"
          >
            <animate attributeName="stroke-dashoffset" dur="2s" from="0" to="4" repeatCount="indefinite"></animate>
          </path>
          <circle fill="#00f5ff" r="0.8">
            <animateMotion 
              dur="4s" 
              path="M0,10 Q2.5,0 5,10 T10,10 T15,10 T20,10 T25,10 T30,10 T35,10 T40,10 T45,10 T50,10 T55,10 T60,10 T65,10 T70,10 T75,10 T80,10 T85,10 T90,10 T95,10 T100,10" 
              repeatCount="indefinite"
            ></animateMotion>
          </circle>
        </svg>
      </div>
      <div className="stitching-divider"></div>
    </div>
  );
}
