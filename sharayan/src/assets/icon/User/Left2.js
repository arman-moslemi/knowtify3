import * as React from "react";
const Left2 = (props) => (
  <svg
    width={44}
    height={51}
    viewBox="0 0 44 51"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g filter="url(#filter0_d_1846_6836)">
      <path
        d="M17.2652 21.8393L24.5987 14.2737C24.9524 13.9088 25.5258 13.9088 25.8794 14.2737L26.7347 15.1561C27.0878 15.5203 27.0885 16.1107 26.7363 16.4758L20.9244 22.5L26.7363 28.5242C27.0885 28.8893 27.0878 29.4797 26.7347 29.8439L25.8794 30.7263C25.5257 31.0912 24.9523 31.0912 24.5987 30.7263L17.2653 23.1607C16.9116 22.7958 16.9116 22.2042 17.2652 21.8393Z"
        fill="#ffffff"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_1846_6836"
        x={0}
        y={0}
        width={44}
        height={51}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feMorphology
          radius={1}
          operator="dilate"
          in="SourceAlpha"
          result="effect1_dropShadow_1846_6836"
        />
        <feOffset dy={3} />
        <feGaussianBlur stdDeviation={8} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 1 0 0 0 0 0.780392 0 0 0 0 0.152941 0 0 0 0.27 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1846_6836"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_1846_6836"
          result="shape"
        />
      </filter>
    </defs>
  </svg>
);
export default Left2;