import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  TextField,
  useTheme,
} from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";
import { useState } from "react";
import axios from "axios";
import { tokens } from "../../theme";

const CreateSubAdmin = () => {
  const navigate = useNavigate();
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const theme = useTheme();
  const allPermissions = [
    "manageUsers",
    "manageProducts",
    "manageTransactions",
    "manageRefunds",
  ];

  const handleFormSubmit = () => {
    setError("");

    axios
      .post(`${BASE_URL}/sub-admins`, {
        email,
        password,
        permissions: selectedPermissions,
      })
      .then(() => {
        navigate("/subadmin-management");
      })
      .catch((err) => {
        setError("An error occurred. Please try again.");
      });
  };

  const handlePermissionChange = (permission) => {
    if (selectedPermissions.includes(permission)) {
      setSelectedPermissions(
        selectedPermissions.filter((p) => p !== permission)
      );
    } else {
      setSelectedPermissions([...selectedPermissions, permission]);
    }
  };

  return (
    <Box m="20px">
      <Header title="CREATE SUB ADMIN" subtitle="Create a New Sub Admin" />

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={checkoutSchema}
      >
        {({ errors, touched, handleBlur, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="30px"
              gridTemplateColumns="repeat(4, minmax(0, 1fr))"
              sx={{
                "& > div": { gridColumn: isNonMobile ? undefined : "span 4" },
              }}
            >
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Email"
                onBlur={handleBlur}
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                name="email"
                sx={{ gridColumn: "span 4" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="password"
                label="Password"
                onBlur={handleBlur}
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                name="password"
                sx={{ gridColumn: "span 4" }}
              />

              <FormControl component="fieldset">
                <h1>Permissions</h1>
                <FormGroup>
                  {allPermissions.map((permission) => (
                    <FormControlLabel
                      key={permission}
                      control={
                        <Checkbox
                          sx={{
                            color: "#9f0000",
                            "&.Mui-checked": {
                              color: "#9f0000",
                            },
                          }}
                          checked={selectedPermissions.includes(permission)}
                          onChange={() => handlePermissionChange(permission)}
                          name={permission}
                        />
                      }
                      label={permission}
                    />
                  ))}
                </FormGroup>
              </FormControl>
            </Box>
            <Box display="flex" justifyContent="center" mt="40px">
              <Button
                variant="contained"
                sx={{
                  marginTop: "10px",
                  height: "50px",
                  width: "500px",
                  borderRadius: "10px",
                  backgroundColor: tokens(theme.palette.mode).redAccent[500],
                  "&:hover": {
                    backgroundColor: tokens(theme.palette.mode).redAccent[400],
                  },
                }}
                onClick={handleFormSubmit}
              >
                Submit
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

const checkoutSchema = yup.object().shape({
  email: yup.string().email("invalid email").required("required"),
  password: yup.string().required("required"),
});
const initialValues = {
  email: "",
  password: "",
};

export default CreateSubAdmin;
