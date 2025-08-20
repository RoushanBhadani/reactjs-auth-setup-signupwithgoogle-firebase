import Dashboard from "../screen/dashboard/dashboard";
import Login from "../screen/login/Login";
import Signup from "../screen/signup/Signup";

const routes = [
  {
    path: "/login",
    element: Login,
    isPrivate: false,
  },
  {
    path: "/signup",
    element: Signup,
    isPrivate: false,
  },
  {
    path: "/",
    element: Dashboard,
    isPrivate: true,
  },
];

export default routes;
