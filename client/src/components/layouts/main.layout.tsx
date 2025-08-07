import { Navigate, Outlet } from "react-router-dom";
import useLocalStorage from "../../hooks/useLocalStorage";
import Header from "../common/header";

const MainLayout = () => {
  const [token] = useLocalStorage("token", "");
  const outlet = token ? <Outlet /> : <Navigate to="/login" replace />; // Redirect to register if no token

  return (
    <div>
      <Header />
      {outlet}
    </div>
  );
};

export default MainLayout;
