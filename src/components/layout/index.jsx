import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../navbar";
import background from "../../assets/background.png"; 
import left_blure from "../../assets/left-top-blure.png"; 

const Layout = () => {
  return (
<div
  className="relative w-full min-h-screen"
  style={{
    backgroundImage: `url(${background})`,
    backgroundRepeat: "repeat",    
    backgroundSize: "auto",        
    backgroundPosition: "top left",
    backgroundColor: "#13082A"
  }}
>
  <img
    src={left_blure}
    alt="left_blure"
    className="absolute top-0 left-0 z-10"
  />
  <Navbar />
  <Outlet />
</div>

  );
};

export default Layout;
