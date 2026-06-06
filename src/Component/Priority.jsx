import React from "react";
const Priority = () => {
  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-red-500">
            🔥High Priority
          </h1>
          <div className="w-6 h-6 rounded-full bg-red-100 text-red-500 text-xs flex items-center justify-center">
            1
          </div>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-1 mt-6 flex gap-3">
          <img
            src="https://img.magnific.com/free-photo/beautiful-cherry-blossoms-trees-blooming-spring_335224-878.jpg"
            alt=""
            className="w-14 h-14 rounded-lg object-cover"
          />

          <div>
            <h1 className="text-xs font-medium text-gray-800">
              Natural Glow Foundation - Premium Line
            </h1>

            <p className="text-xs text-gray-400 mt-2">
              BareFace Cosmetics • 75% complete
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-5">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-yellow-500">⚠️At Risk</h1>

          <div className="w-6 h-6 rounded-full bg-yellow-100 text-yellow-600 text-xs flex items-center justify-center">
            0
          </div>
        </div>
      </div>
    </div>
  );
};

export default Priority;
