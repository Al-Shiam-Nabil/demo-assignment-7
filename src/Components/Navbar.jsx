import React from "react";
import { FaPlus } from "react-icons/fa6";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-b-sm max-w-[1440px] mx-auto px-4 lg:px-7 border-b border-[#E9E9E9]">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="lg:hidden mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="cursor-pointer hover:text-gray-400">
              <a>Home</a>
            </li>

            <li className="cursor-pointer hover:text-gray-400">
              <a>FAQ</a>
            </li>
            <li className="cursor-pointer hover:text-gray-400">
              <a>Changelog</a>
            </li>
            <li className="cursor-pointer hover:text-gray-400">
              <a>Blog</a>
            </li>
            <li className="cursor-pointer hover:text-gray-400">
              <a>Download</a>
            </li>
            <li className="cursor-pointer hover:text-gray-400">
              <a>Contact</a>
            </li>
            <li className="mt-4">
              <a className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white hover:scale-105 transition-all duration-300">
                <FaPlus /> New Ticket
              </a>
            </li>
          </ul>
        </div>
        <a className="text-xl lg:text-2xl font-bold text-[#130B2D] text-nowrap">
          CS — Ticket System
        </a>
      </div>
      <div className="navbar-end hidden lg:flex w-full">
        <ul className="flex justify-center items-center gap-7 px-1 ">
          <li className="cursor-pointer hover:text-gray-400">
            <a>Home</a>
          </li>

          <li className="cursor-pointer hover:text-gray-400">
            <a>FAQ</a>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <a>Changelog</a>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <a>Blog</a>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <a>Download</a>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <a>Contact</a>
          </li>
          <li>
            <a className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white hover:scale-105 transition-all duration-300">
              <FaPlus /> New Ticket
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
