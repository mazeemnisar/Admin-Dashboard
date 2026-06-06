import React from "react";
const Activity = () => {
  const cards=[
    {
      title:" Marcus Chen Approved Design Phase",
      description:"Natural Glow Foundation - Premium Line • 2 hours ago",
    },
    {
      title:"Admin User Updated project timeline",
      description:"Natural Glow Foundation - Premium Line • 5 hours ago",
    },
    {
      title:"Sarah Kim Uploaded mockup files ",
      description:"Natural Glow Foundation - Premium Line • 1 day ago",
    },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-8">
      <h1 className="text-xl font-semibold text-gray-900">Recent Activity</h1>

      <div className="flex gap-4 mt-6 ">
        {cards.map((card,index)=>(
          <div key={index} className="w-96 bg-gray-50 border border-gray-200 rounded-xl p-5">
          <h1 className="text-sm font-medium text-gray-800">
            {card.title}
          </h1>

          <p className="text-xs text-gray-400 mt-3">
           {card.description}
          </p>
        </div>
        ))}
      </div>
    </div>
  );
};

export default Activity;
