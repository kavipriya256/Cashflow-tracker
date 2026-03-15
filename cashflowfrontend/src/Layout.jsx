import Dashboard from "./Dashboard";
import { Outlet } from "react-router-dom";
import './style.css';

function Layout() {
  return (
    <>
      <Dashboard />
      <Outlet />
    </>
  );
}

export default Layout;
