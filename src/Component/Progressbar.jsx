import React from "react";

const Progressbar = ({ width , color  }) => {
  return (
    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full "
        style={{
          width: `${width}%`,
          backgroundColor: `${color}`,
        }}
      />
    </div>
  );
};

export default Progressbar;
