import React from "react";
const SmallCards = () => {
  const cards = [
    {
      title: "Bottlenecks",
      change: "⚠️",
      value: "1",
      valueColor: "text-red-500",
      footer: "Projects stalled",
    },
    {
      title: "Avg Cycle Time",
      change: " 📈- 2 days",
      changeColor: "text-green-500",
      value: "12.5",
      footer: "days to completion",
    },
  ];
  return (
    <div className="grid grid-cols-4 gap-5 mt-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="w-72 h-40 bg-white border border-gray-200 rounded-2xl p-6"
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
          <p className="text-xs text-gray-400 mt-3">{card.footer}</p>
        </div>
      ))}
    </div>
  );
};

export default SmallCards;
