import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar';

export default function Layout() {
  const location = useLocation();
  // Hide Navbar on login and register
  const hideNavbar = ["/login", "/register", "/verify-email"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <main>
        <Outlet />
      </main>
    </>
  );
}
