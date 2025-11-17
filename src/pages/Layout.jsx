import React from "react";
import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <Link to="/students">Students</Link>
      &nbsp;&nbsp;&nbsp;
      <Link to="/faculteis">Faculties</Link>
      <Outlet />
    </div>
  );
}

export default Layout;
