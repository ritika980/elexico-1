import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("elexico_auth");
    navigate(auth ? "/dashboard" : "/auth");
  }, [navigate]);

  return null;
};

export default Index;
