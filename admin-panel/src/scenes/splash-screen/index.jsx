import { Box } from "@mui/material";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    const delay = setTimeout(() => {
      clearTimeout(delay);
      if (accessToken) {
        navigate("/");
      } else {
        navigate("/login");
      }
    }, 2000);
  }, [accessToken, navigate]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
      }}
    >
      <img src={require("../../assets/techout.jpeg")} alt="Logo" />
    </Box>
  );
};

export default SplashScreen;
