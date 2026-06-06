import React from "react";
import Progressbar from "./Progressbar";
const TopCards = () => {
  const cards = [
    {
      title: "Total Projects",
      change: "📉 +12%",
      changeColor: "text-green-500",
      value: "1",
      footer: "1 active • 0 completed",
    },
    {
      title: "Avg Progress",
      change: "📉 +5%",
      changeColor: "text-green-500",
      value: "75%",
      progress: true,
    },
    {
      title: "Pending Approvals",
      change: "📈 -8%",
      changeColor: "text-red-500",
      value: "0",
      footer: "Under control",
    },
    {
      title: "On-Time Performance",
      change: "📉 +3%",
      changeColor: "text-green-500",
      value: "100%",
      valueColor: "text-green-500",
      footer: "1 project on track",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-5 mt-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="w-72 h-40 bg-white border border-gray-200 rounded-2xl p-6 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">{card.title}</p>

            <p className={`text-xs font-medium ${card.changeColor}`}>
              {card.change}
            </p>
          </div>

          <h1 className={`text-5xl font-bold mt-4 ${card.valueColor || ""}`}>
            {card.value}
          </h1>

          {card.progress ? (
            <Progressbar width={85} color="blue "/>
          ) : (
            <p className="text-xs text-gray-400 mt-3">{card.footer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default TopCards;
