import React from "react";
import Progressbar from "./Progressbar";
const Clients = () => {
  return (
    <div className=" bg-white border border-gray-200 rounded-2xl p-6">
      <h1 className="text-lg font-semibold text-gray-900">
        Top Clients by Projects
      </h1>

      <div className="mt-10 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-800">
            BareFace Cosmetics
          </p>

          <p className="text-sm text-gray-400">1 projects</p>
        </div>

       <Progressbar width={100} color="purple"/>
      </div>
    </div>
  );
};

export default Clients;
