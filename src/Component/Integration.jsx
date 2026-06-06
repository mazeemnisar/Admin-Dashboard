import React from "react";
const cards=[
  {
    title:"QRP Workflow",
    description:"Last sync: 5 minutes ago",
    footer:"✔️All records synced"
  },
  {
     title:"CRM Connection",
    description:" Last sync: 12 minutes ago",
    footer:"✔️Client data current"
  },
  {
     title:"ERP System",
    description:"Last sync: 8 minutes ago",
    footer:"✔️Financial data synced"
  },
  {
     title:"Asset Library",
    description:"Last sync: 3 minutes ago",
    footer:"✔️Assets accessible"
  },
]
const Integration = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Integration Health Status
          </h1>

          <p className="text-sm text-gray-400 mt-2">
            System connections and data sync status
          </p>
        </div>

        <button className="bg-green-50 border border-green-200 text-green-600 px-5 py-2 rounded-lg text-sm">
          All Systems Operational
        </button>
      </div>

      <div className="flex gap-4 mt-6">
        {cards.map((card,index)=>(
          <div key={index} className="w-72 bg-gray-50 border border-gray-200 rounded-xl p-4">
          <h1 className="text-sm font-semibold">{card.title}</h1>
          <p className="text-xs text-gray-400 mt-3">{card.description}</p>
          <p className="text-xs text-green-500 mt-2">{card.footer}</p>
        </div>

        ))}
      </div>
    </div>
  );
};

export default Integration;
