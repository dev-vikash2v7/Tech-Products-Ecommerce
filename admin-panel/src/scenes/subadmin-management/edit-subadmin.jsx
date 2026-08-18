import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../config";
import { useEffect, useState } from "react";
import axios from "axios";
import { tokens } from "../../theme";

const EditSubadmin = () => {
  const [permissions, setPermissions] = useState({
    userManagement: false,
    productManagement: false,
    transactionManagement: false,
    refundManagement: false,
  });
  const [subAdmin, setSubAdmin] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => {
    // Fetch subadmin details for editing
    axios
      .get(`${BASE_URL}/sub-admins/${id}`)
      .then((response) => {
        setSubAdmin(response.data);
        setPermissions(response.data.permissions);
      })
      .catch((error) => {
        console.error("Error fetching subadmin details:", error);
      });
  }, [id]);

  const handlePermissionChange = (permission) => {
    setPermissions((prevPermissions) => ({
      ...prevPermissions,
      [permission]: !prevPermissions[permission],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update subadmin permissions
    axios
      .put(`${BASE_URL}/sub-admins/${id}`, { permissions })
      .then(() => {
        navigate("/subadmin-management"); // Navigate back after successful update
      })
      .catch((error) => {
        console.error("Error updating subadmin permissions:", error);
      });
  };

  return (
    <Box m="20px">
      <Header
        title="EDIT ACCESS"
        subtitle="Managing Admin Permissions and Access"
      />
      {/* 1 */}
      <Box>
        <FormControlLabel
          key="userManagement"
          control={
            <Checkbox
              sx={{
                color: "#9f0000",
                "&.Mui-checked": {
                  color: "#9f0000",
                },
              }}
              checked={permissions.userManagement}
              onChange={() => handlePermissionChange("userManagement")}
              name="Manage Users"
            />
          }
          label="Manage Users"
        />
      </Box>
      {/* 2 */}
      <Box>
        <FormControlLabel
          key="productManagement"
          control={
            <Checkbox
              sx={{
                color: "#9f0000",
                "&.Mui-checked": {
                  color: "#9f0000",
                },
              }}
              checked={permissions.productManagement}
              onChange={() => handlePermissionChange("productManagement")}
              name="Manage Products"
            />
          }
          label="Manage Products"
        />
      </Box>
      {/* 3 */}
      <Box>
        <FormControlLabel
          key="transactionManagement"
          control={
            <Checkbox
              sx={{
                color: "#9f0000",
                "&.Mui-checked": {
                  color: "#9f0000",
                },
              }}
              checked={permissions.transactionManagement}
              onChange={() => handlePermissionChange("transactionManagement")}
              name="Manage Transactions"
            />
          }
          label="Manage Transactions"
        />
      </Box>
      {/* 4 */}
      <Box>
        <FormControlLabel
          key="refundManagement"
          control={
            <Checkbox
              sx={{
                color: "#9f0000",
                "&.Mui-checked": {
                  color: "#9f0000",
                },
              }}
              checked={permissions.refundManagement}
              onChange={() => handlePermissionChange("refundManagement")}
              name="Manage Refunds"
            />
          }
          label="Manage Refunds"
        />
      </Box>

      {/* Submit button */}
      <Box display="flex" justifyContent="center" mt="40px">
        <Button
          onClick={handleSubmit}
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
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default EditSubadmin;
