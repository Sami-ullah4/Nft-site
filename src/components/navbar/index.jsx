import { Menu, Search } from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/icons/logo.png";
import shoping from "../../assets/icons/shoping.png";
import cart_image1 from "../../assets/cart_image1.png";
import cart_image2 from "../../assets/cart_image2.jpg";
import cart_image3 from "../../assets/cart_image3.png";
import varified from "../../assets/varified_button.png";
import shoping_ig from "../../assets/cart_shoping_big.png";
import error from "../../assets/icons/error.png";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [cart, setCart] = useState(false);

  const handleClose = () => {
    setCart(false);
  };

  const handleShopping = () => {
    setCart((prev) => !prev);
  };

  return (
    <nav className=" h-16 px-12 flex items-center justify-between text-white bg-[#1B1136] shadow-md">
      <div className="relative z-10">
        <img
          src={logo}
          alt="Logo"
          className="w-32 h-2/6 object-contain object-left cursor-pointer"
        />
      </div>

      {/* Nav Links */}
      <div className="lg:flex items-center gap-12 hidden">
        <NavLink to="create" className="font-[350]">
          Create
        </NavLink>
        <NavLink className="text-nowrap font-[350]" to="wallet">
          My Wallet
        </NavLink>
        <NavLink to="browser" className="font-[350]">
          Browser
        </NavLink>
        <NavLink className="text-nowrap font-[350]" to="rod_map">
          Rod map
        </NavLink>

        <Search size={26} />

        <button className="text-white text-nowrap bg-purple rounded-full px-4 py-2 font-Sans">
          Connect Wallet
        </button>

        {/* Cart Icon */}
        <div className="relative z-40 cursor-pointer" onClick={handleShopping}>
          <img
            src={shoping}
            alt="shopping cart"
            className="w-9 cursor-pointer"
          />
          <div className="absolute -top-1 right-1 w-3 h-3 flex items-center justify-center rounded-full bg-red-500 text-white text-xs pointer-events-none">
            1
          </div>
        </div>
      </div>

      {/* Mobile Menu Icon */}
      <div className="lg:hidden" onClick={handleShopping}>
        <Menu />
      </div>

      {/* Cart Dropdown */}
      <AnimatePresence>
        {cart && (
          <motion.div
            key="cart"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.2 }}
            className="p-5 absolute top-16 right-0 w-full lg:w-[400px] 
             bg-white/10 backdrop-blur-md 
             text-white  flex gap-5 flex-col 
             z-50 "
          >
            {/* Cart Header */}
            <div className="flex justify-between items-center">
              <div className="flex justify-center items-center gap-2">
                <h1 className="font-bold">Your Cart</h1>
                <img
                  src={error}
                  alt="close icon"
                  className="w-4 h-4 cursor-pointer"
                  onClick={handleClose}
                />
              </div>
              <div
                onClick={handleClose}
                className="text-[14px] font-[350] cursor-pointer"
              >
                Close
              </div>
            </div>

            <hr className="bg-white/30 w-full" />

            <div className="flex justify-between">
              <h1 className="text-[16px] font-semibold">4 Items</h1>
              <div className="text-[16px] cursor-pointer">Clear all</div>
            </div>

            <div className="flex justify-between mt-4">
              <img
                src={cart_image1}
                alt="image"
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <h1 className="text-[15px] font-[500]">Highland Cow #179</h1>
                <p className="text-[14.5px] font-[300]">Good Morning Cafe</p>
                <p className="text-[13px] text-[#B3B3B3] font-[250]">
                  Creator earnings: 10%
                </p>
              </div>
              <img
                src={shoping_ig}
                alt=""
                className="w-4 object-contain bg-no-repeat"
              />
            </div>

            <div className="flex justify-between mt-4 items-center">
              <img
                src={cart_image2}
                alt="image"
                className="w-[90px] h-[90px] rounded-2xl object-cover"
              />
              <div>
                <h1 className="text-[15px] font-[500]">Highland Cow #252</h1>
                <div className="flex items-center gap-1">
                  <p className="text-[14.5px] font-[300]">Good Morning..</p>
                  <img src={varified} alt="verified" className="w-6" />
                </div>
                <p className="text-[13px] text-[#B3B3B3] font-[250]">
                  Creator earnings: 10%
                </p>
              </div>
              <div className="text-[14.5px] font-[400]">0.300 ETH</div>
            </div>

            <div className="flex justify-between mt-4 items-center">
              <img
                src={cart_image3}
                alt="image"
                className="w-[90px] h-[90px] rounded-2xl object-cover"
              />
              <div>
                <h1 className="text-[15px] font-[500]">Highland Cow #252</h1>
                <div className="flex items-center gap-1">
                  <p className="text-[14.5px] font-[300]">Good Morning..</p>
                  <img src={varified} alt="verified" className="w-6" />
                </div>
                <p className="text-[13px] text-[#B3B3B3] font-[250]">
                  Creator earnings: 10%
                </p>
              </div>
              <div className="text-[14.5px] font-[400]">6.900 ETH</div>
            </div>
            <div className="flex justify-between mt-4 items-center">
              <img
                src={cart_image3}
                alt="image"
                className="w-[90px] h-[90px] rounded-2xl object-cover"
              />
              <div>
                <h1 className="text-[15px] font-[500]">Highland Cow #252</h1>
                <div className="flex items-center gap-1">
                  <p className="text-[14.5px] font-[300]">Good Morning..</p>
                  <img src={varified} alt="verified" className="w-6" />
                </div>
                <p className="text-[13px] text-[#B3B3B3] font-[250]">
                  Creator earnings: 10%
                </p>
              </div>
              <div className="text-[14.5px] font-[400]">6.900 ETH</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
