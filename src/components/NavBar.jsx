import { NavLink } from "react-router-dom";
import { PostBlogDialog } from "./PostBlogDialog";

const NavBar = () => {
  return (
    <nav className="w-full text-black py-3 px-4 md:px-10 sticky top-0 z-50 bg-white rounded-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-xl font-bold font-grover">Blog</h1>
        </div>

        {/* Navigation links */}
        <div className="flex-1 flex justify-center">
          <ul className="flex gap-4 sm:gap-6 text-sm sm:text-base">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md transition-colors ${
                    isActive ? "bg-black text-white" : "hover:text-gray-600"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md transition-colors ${
                    isActive ? "bg-black text-white" : "hover:text-gray-600"
                  }`
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/saved"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md transition-colors ${
                    isActive ? "bg-black text-white" : "hover:text-gray-600"
                  }`
                }
              >
                Saved
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Post Blog button */}
        <div className="flex-shrink-0">
          <PostBlogDialog />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
