import Navbar from "./Navbar";
import Header from "./Header";
import TopCards from "./TopCards";
import SmallCards from "./SmallCards";
import Integration from "./Integration";
import Status from "./Status";
import Clients from "./Clients";
import Priority from "./Priority";

import Activity from "./Activity";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="px-16 py-10">
        <Header />

        <TopCards />

        <SmallCards />

        <Integration />

        <div className="grid grid-cols-3 gap-5 mt-8">
          <Status />

          <Clients />

          <Priority />
        </div>
        <Activity />
      </div>
    </div>
  );
};

export default Dashboard;
