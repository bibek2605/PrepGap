import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "./services/Axios";
import Loading from "./pages/general/Loading";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await API.get("/api/auth/get-me");
        setAuthenticated(true);
      } catch{
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <Loading/>;
  }

  return authenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;