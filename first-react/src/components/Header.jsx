import React, { useState } from "react";

const Header = ({ loginToggle, isLogin }) => {
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand">Navbar</a>
          <div>
            {isLogin ? (
              <button className="btn btn-danger" onClick={loginToggle}>
                LogOut
              </button>
            ) : (
              <button className="btn btn-success me-1" onClick={loginToggle}>
                Login
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
