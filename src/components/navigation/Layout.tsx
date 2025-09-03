
import { NavLink, Outlet } from "react-router-dom";
import { Paths } from "../../utils/paths.ts";
import Avatar from "@mui/material/Avatar";
import { useSelector } from "react-redux";

const Layout = () => {

  const authUser = useSelector(
    (state: { auth: { authUser: string } }) => state.auth.authUser
  );

  return (
    <div>

      <nav>
        <ul className="nav-list">
          <NavLink to={Paths.HOME}>
            <li>Home</li>
          </NavLink>
          <NavLink to={Paths.CART}>
            <li>ShoppingCart</li>
          </NavLink>
          <NavLink to={Paths.CUSTOMERS}>
            <li>Customers</li>
          </NavLink>
          <NavLink to={Paths.ORDERS}>
            <li>Orders</li>
          </NavLink>
          <NavLink to={Paths.PRODUCTS}>
            <li>Products</li>
          </NavLink>
        </ul>
      </nav>


      {authUser && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end", // push content to the right
            padding: "10px",
            gap: "10px", // space between name and avatar
          }}
        >
          {/* Show the full user name */}
          <span>{authUser}</span>


          <Avatar>{authUser.charAt(0).toUpperCase()}</Avatar>
        </div>
      )}


      <Outlet />
    </div>
  );
};

export default Layout;
