import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const RootLayout = () => {
  // let isLoggedIn = false;
  return (
<div>
 <Outlet/>
</div>
  )
};

export default RootLayout;
