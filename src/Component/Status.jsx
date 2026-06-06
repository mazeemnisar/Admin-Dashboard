import React from "react";
import Progressbar from "./Progressbar";

const Status = () => {
  const Data = [
    {
      title: "In Progress",
      value: "1 (100%)",
      width: 100

    },
    {
      title: "In Review",
      value: "0 (0%)",
      width: "0",
    },
    {
      title: "Awaiting Approval",
      value: "0 (0%)",
      width: "0",
    },
    {
      title: "Approved",
      value: "0 (0%)",
      width: "0",
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6">
      <h1 className="text-lg font-semibold text-gray-900">
        Projects by Status
      </h1>

      <div className="mt-8">
        {Data.map((item, index) => (
          <div key={index} className={index !== 0 ? "mt-6" : ""}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">{item.title}</p>

              <p className="text-sm text-gray-400">{item.value}</p>
            </div>

            <Progressbar width={item.width} color="blue" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Status;
