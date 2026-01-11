import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { UserTokenContext } from "../../Context/UserTokenContext";

export default function NavBar() {
  let { token, setToken } = useContext(UserTokenContext);
  let navigate = useNavigate();
  console.log(token);

  function logOut() {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <>
      <nav className="bg-white  fixed top-0 z-50 left-0 right-0">
        <div className="max-w-screen-2xl pr-7 md:pr-24 mx-auto  py-1 flex justify-between items-center">
          {/* Logo */}
          <div className="flex ">
            <img
              src="https://res.cloudinary.com/djvzbznry/image/upload/v1749622979/el-zafer-logo_l6b5ly.png"
              alt="El Zafer Logo"
              className="h-20   md:h-40"
            />
          </div>

          {/* Hamburger Button */}

          {/* Navigation Items */}
          <ul className={`lg:flex gap-4 items-center lg:mt-0`}>
            
            {token ? (
              <li>
                <button
                  className=" border-0  p-3 rounded-3xl main-gradient m-2 text-white text-3xl"
                  onClick={logOut}
                >
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li>
              <NavLink to="/login" className="block p-0">
                <div className="border-0  p-3 rounded-3xl main-gradient m-2">
                  <p className="text-3xl text-white">Sign In</p>
                </div>
              </NavLink>
            </li>
            <li>
              <NavLink to="/signup" className="block p-0">
                <div className="border-0  p-3 rounded-3xl main-gradient m-2">
                  <p className="text-3xl text-white">Sign Up</p>
                </div>
              </NavLink>
            </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
}
