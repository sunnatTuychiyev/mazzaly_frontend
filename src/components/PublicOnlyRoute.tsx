// import { Navigate } from "react-router-dom";
// import Cookies from "js-cookie";

// const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
//   const user = Cookies.get("user");

//   if (user) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// };

// export default PublicOnlyRoute;

import { Navigate } from "react-router-dom";
import { getAccessToken } from "@/utils/auth";

const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
  // Mini App yoki Web'da token borligini tekshirish
  const token = getAccessToken();

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicOnlyRoute;