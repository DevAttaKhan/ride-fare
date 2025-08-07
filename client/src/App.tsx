import "react-toastify/dist/ReactToastify.css";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <RouterProvider router={routes} />;
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
