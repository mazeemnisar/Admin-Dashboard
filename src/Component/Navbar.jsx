import React from "react";

const Navbar = () => {
  return (
    <div className="h-16 bg-white border-b border-gray-200 px-16">
      <div className="grid grid-cols-4 h-full items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold italic text-blue-600">Qnect.</h1>

          <p className="text-xs text-gray-400">Admin Portal</p>
        </div>
        <div className="col-span-2 flex justify-center items-center gap-7  text-sm">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Dashboard
          </button>

          <button className="text-gray-700">📁 Project Management</button>

          <button className="text-gray-700 ">⚙️ Operations</button>
        </div>

        <div className="flex justify-end items-center gap-6">
          <div className="relative">
            <div className="text-xl">🔔</div>

            <div className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">
              3
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              A
            </div>

            <div>
              <h1 className="text-sm font-semibold text-gray-800">
                Admin User
              </h1>

              <p className="text-xs text-gray-400">admin@qnect.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
