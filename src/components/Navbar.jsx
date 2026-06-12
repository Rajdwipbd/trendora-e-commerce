import React, { useState } from 'react';
import Search from './Search';
import Modal from './Modal';

const Navbar = ({
  cartData,
  totalPrice,
  handleRemoveFromCart,
  handleSearch, toggleDarkMode,darkMode
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mx-1 sticky top-0 z-50">
  <div className="navbar bg-base-100 shadow-sm flex-wrap">

    {/* Left Side */}
    <div className="flex flex-col sm:flex-row flex-1 gap-2 sm:gap-4">

      <div className="bg-gray-100 rounded w-fit">
        <a className="btn btn-ghost text-lg sm:flex  sm:text-xl text-cyan-600">
          Trendora
        </a>
      </div>

      <div className="w-full sm:w-auto">
        <Search handleSearch={handleSearch} />
      </div>

    </div>

    {/* Right Side */}
    <div className='flex justify-center'>
      <div className="flex items-center gap-2 mt-2 sm:mt-0">

      {/* Dark Mode */}
      <button
        onClick={toggleDarkMode}
        className="btn btn-sm btn-outline"
      >
        {darkMode ? "Light" : "Dark"}
      </button>

      {/* Cart */}
      <div className="dropdown dropdown-start">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle"
        >
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="badge badge-sm indicator-item">
              {cartData.length}
            </span>
          </div>
        </div>

        <div className="card card-compact dropdown-content bg-base-100 z-10 mt-3 w-42 shadow
                left-1/2 -translate-x-1/2
                md:left-auto md:translate-x-0 md:right-0">
          <div className="card-body">
            <span className="text-lg font-bold">
              {cartData.length}
            </span>

            <span className="text-info">
              Subtotal: ${totalPrice}
            </span>

            <div className="card-actions flex-col">
              <button
                onClick={() => setIsOpen(true)}
                className="btn btn-primary w-full"
              >
                View cart
              </button>

              <button className="bg-blue-500 py-2 text-white rounded px-4 w-full">
                Order now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Avatar */}
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle avatar"
        >
          <div className="w-10 rounded-full">
            <img
              alt="profile"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            />
          </div>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
        >
          <li><a>Profile</a></li>
          <li><a>Settings</a></li>
          <li><a>Logout</a></li>
        </ul>
      </div>

    </div>
    </div>

  </div>

  <Modal
    cartData={cartData}
    isOpen={isOpen}
    setIsOpen={setIsOpen}
    handleRemoveFromCart={handleRemoveFromCart}
  />
</div>
  );
};

export default Navbar;