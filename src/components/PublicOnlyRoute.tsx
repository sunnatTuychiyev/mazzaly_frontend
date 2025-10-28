import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
  const user = Cookies.get("user");

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicOnlyRoute;

