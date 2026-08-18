import React, { useState } from "react";
import { Box, TextField, Button, Typography, Link } from "@mui/material";
import * as Yup from "yup";
import axios from "axios";
import { BASE_URL } from "../../config";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (!username || !email || !password || !repeatPassword) {
      setError("Please fill in all the fields.");
      return;
    }

    if (password !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");

    const userData = {
      username,
      email,
      password,
    };

    axios
      .post(`${BASE_URL}/admin/register`, userData)
      .then((response) => {
        window.location.href = "/login";
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to create an account. Please try again.");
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
        Register
      </Typography>
      <form>
        <TextField
          id="username"
          name="username"
          label="Username"
          variant="outlined"
          margin="normal"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          variant="outlined"
          margin="normal"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
        <TextField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          variant="outlined"
          margin="normal"
          fullWidth
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
        />
        <Box display="flex" justifyContent="center" mt="40px">
          <Button
            type="submit"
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
            onClick={handleRegister}
          >
            Register
          </Button>
        </Box>
      </form>

      <Typography variant="body2" style={{ marginTop: "16px" }}>
        Already have an account?{" "}
        <Link
          sx={{
            color: "#9f0000",
            "&:hover": {
              color: "#e2726e",
            },
            marginLeft: "5px",
            fontSize: "16px",
          }}
          href="/login"
        >
          Login
        </Link>
      </Typography>
    </Box>
  );
};

export default Register;
