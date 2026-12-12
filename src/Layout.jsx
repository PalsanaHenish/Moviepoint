import Topnavbar from "./Topnavbar";
import { Outlet } from "react-router-dom";
import Sidenavbar from "./Sidenavbar";
import Footer from "./Footer";
import Signup from './Signup'
import Login from './Login'


function Layout() {
  return (
    <>
      <Login />
      <Signup />
      <Sidenavbar />
      <Topnavbar />
      <Outlet />
      <Footer/>
    </>
  );
}

export default Layout;
