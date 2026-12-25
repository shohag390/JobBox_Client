import { Outlet } from "react-router";
import DashSideBar from "../pages/Dashboard/DashSideBar";
import DashNav from "../pages/Dashboard/DashNav";

const DashboardLayout = () => {
  return (
    <div className="flex w-full">
      <aside className="w-0 lg:w-[20%]">
        <DashSideBar />
      </aside>

      <main className="w-full lg:w-[80%]">
        <DashNav />
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
