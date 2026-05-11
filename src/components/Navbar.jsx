import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";

const Navbar = () => {
  const {page} = useSelector((state) => state.nav);
  const {user} = useSelector((state) => state.auth);
  console.log("page", page);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  }
  console.log("user", user);
  return (
    <div className="fixed border-1 bg-[#faf7f2] border-amber-500 top-0 left-0 right-0 z-50 px-6 py-6">
      <div className="mx-auto flex items-center justify-between max-w-6xl">
        <Link to="/">
          <div className="border-2 border-amber-500 rounded-sm p-1 px-4">
            <span className="font-bold text-amber-500">Quizzard</span>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          {page === "home" && (
            <>
              <Link
                to={"/user"}
                className="text-amber-500 p-1 px-4 rounded-sm border border-amber-500"
              >
                User
              </Link>
              <Link
                to={"/admin"}
                className="text-white p-1 px-4 rounded-sm bg-amber-500"
              >
                Admin
              </Link>
            </>
          )}
          {page === "admin" && (
            <>
              <Link
                to={"/"}
                className="text-amber-500 p-1 px-4 rounded-sm border border-amber-500"
              >
                Home
              </Link>
            </>
          )}
          {page === "auth" && (
            <>
             
            </>
          )}
          {page === "user" && (
            <>
              <button className="text-amber-500 p-1 px-4 rounded-sm border border-amber-500">
                {user && user.name}
              </button>
              <button onClick={handleLogout} className="cursor-pointer text-white p-1 px-4 rounded-sm bg-amber-500">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;