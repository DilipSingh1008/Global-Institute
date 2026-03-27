import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={3200}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{
          borderRadius: "22px",
          background: "rgba(255,255,255,0.96)",
          color: "#10223a",
          border: "1px solid rgba(13,40,78,0.08)",
          boxShadow: "0 24px 60px rgba(6,23,54,0.16)",
        }}
      />
    </BrowserRouter>
  );
}

export default App;
