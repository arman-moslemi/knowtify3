import * as React from "react";
const Right = (props) => (
  <svg
    width={44}
    height={51}
    viewBox="0 0 44 51"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g filter="url(#filter0_d_1846_6835)">
      <path
        d="M26.7348 23.1607L19.4013 30.7263C19.0476 31.0912 18.4742 31.0912 18.1206 30.7263L17.2653 29.8439C16.9122 29.4797 16.9115 28.8893 17.2637 28.5242L23.0756 22.5L17.2637 16.4758C16.9115 16.1107 16.9122 15.5203 17.2653 15.1561L18.1206 14.2737C18.4743 13.9088 19.0477 13.9088 19.4013 14.2737L26.7347 21.8393C27.0884 22.2042 27.0884 22.7958 26.7348 23.1607Z"
        fill="white"
      />
    </g>
    <defs>
      <filter
        id="filter0_d_1846_6835"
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
          result="effect1_dropShadow_1846_6835"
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
          result="effect1_dropShadow_1846_6835"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_1846_6835"
          result="shape"
        />
      </filter>
    </defs>
  </svg>
);
export default Right;
