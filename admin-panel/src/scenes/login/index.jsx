import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Link,
  useTheme,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { BASE_URL } from "../../config";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
  });

  const handleLogin = () => {
    const userData = {
      username: username,
      password: password,
    };
    axios
      .post(`${BASE_URL}/admin/login`, userData)
      .then((response) => {
        const { accessToken, refreshToken, role, permissions } = response.data;
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("role", role);

        if (role === "subadmin") {
          console.log(permissions);
          localStorage.setItem("permissions", JSON.stringify(permissions));
        }

        window.location.href = "/";
      })
      .catch((error) => {
        console.error("Login error:", error);
      });
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      <Box alignSelf="center" height="150px" width="150px" display="flex">
        <img
          alt="profile-user"
          width="100%"
          height="100%"
          src={require("../../assets/techoutLogo.png")}
          style={{ cursor: "pointer", objectFit: "cover" }}
        />
      </Box>
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>
      <form onSubmit={formik.handleLogin}>
        <TextField
          id="username"
          name="username"
          label="Username"
          type="username"
          variant="outlined"
          margin="normal"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          id="password"
          name="password"
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Box display="flex" justifyContent="center" mt="40px">
          <Button
            variant="contained"
            sx={{
              marginTop: "10px",
              height: "50px",
              width: "500px",
              borderRadius: "10px",
              backgroundColor: "#9f0000",
              "&:hover": {
                backgroundColor: "#e2726e",
              },
            }}
            onClick={handleLogin}
          >
            Login
          </Button>
        </Box>
      </form>
      <Typography variant="body2" style={{ marginTop: "16px" }}>
        <Link href="#">Forgot Password?</Link>
      </Typography>
      <Typography variant="body2" style={{ marginTop: "16px" }}>
        Don't have an account?{" "}
        <Link
          sx={{
            color: "#9f0000",
            "&:hover": {
              color: "#e2726e",
            },
            marginLeft: "5px",
            fontSize: "16px",
          }}
          href="/register"
        >
          Register
        </Link>
      </Typography>
    </Box>
  );
};

export default Login;
