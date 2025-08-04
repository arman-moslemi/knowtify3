import * as React from "react";
const Menu = (props) => (
  <svg
    width={props.width}
    height={props.height}
    viewBox="0 0 26 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2 2H24.5"
      stroke={props.fill}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M2 9.5H24.5"
      stroke={props.fill}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M2 17H24.5"
      stroke={props.fill}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </svg>
);
export default Menu;
