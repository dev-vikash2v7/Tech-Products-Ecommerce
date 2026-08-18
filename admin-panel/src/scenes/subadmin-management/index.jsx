import { Box, Button, Typography } from "@mui/material";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import { tokens } from "../../theme";
import { useTheme } from "@mui/material";
import { BASE_URL } from "../../config";
import { useNavigate } from "react-router-dom";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Swal from "sweetalert2";

const SubAdminManagement = () => {
  const navigate = useNavigate();
  const [subadmins, setSubadmins] = useState([]);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/sub-admins`)
      .then((response) => {
        setSubadmins(response.data);
      })
      .catch((error) => {
        console.error("Error fetching subadmins:", error);
      });
  }, []);

  const handleDelete = (subadminId) => {
    Swal.fire({
      title: "Delete Sub Admin",
      text: "Are you sure you want to delete this sub admin?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        // Perform the deletion action
        axios
          .delete(`${BASE_URL}/sub-admins/${subadminId}`)
          .then(() => {
            // Remove the deleted subadmin from the state
            setSubadmins((prevSubadmins) =>
              prevSubadmins.filter((subadmin) => subadmin._id !== subadminId)
            );
            // Show success notification
            Swal.fire("Deleted!", "The sub admin has been deleted.", "success");
          })
          .catch((error) => {
            console.error("Error deleting subadmin:", error);
            // Show error notification
            Swal.fire(
              "Error",
              "An error occurred while deleting the sub admin.",
              "error"
            );
          });
      }
    });
  };
  const columns = [
    { field: "_id", headerName: "ID" },
    {
      field: "email",
      headerName: "Email",
      flex: 0.5,
      cellClassName: "name-column--cell",
    },
    {
      field: "permissions",
      headerName: "Permissions",
      flex: 1,
      valueGetter: (params) => {
        const permissions = params.row.permissions;
        const moduleList = Object.keys(permissions).filter(
          (module) => permissions[module]
        );
        return moduleList.length > 0 ? moduleList.join(", ") : "null";
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      renderCell: (params) => (
        <>
          <Button
            variant="contained"
            sx={{
              height: "30px",
              borderRadius: "10px",
              backgroundColor: tokens(theme.palette.mode).primary[500],
              "&:hover": {
                backgroundColor: tokens(theme.palette.mode).primary[400],
              },
            }}
            onClick={() =>
              navigate(`/edit-subadmin-management/${params.row._id}`)
            }
          >
            Edit
          </Button>
          <Button
            variant="contained"
            sx={{
              height: "30px",
              marginLeft: "10px",
              borderRadius: "10px",
              backgroundColor: tokens(theme.palette.mode).redAccent[500],
              "&:hover": {
                backgroundColor: tokens(theme.palette.mode).redAccent[400],
              },
            }}
            onClick={() => handleDelete(params.row._id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="SUB ADMIN MANAGEMENT"
          subtitle="Managing the Sub Admins"
        />
        <Box>
          <Button
            sx={{
              backgroundColor: colors.redAccent[500],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
            }}
            onClick={() => navigate("/create-subadmin-management")}
          >
            Create a Sub Admin
          </Button>
        </Box>
      </Box>

      {subadmins.length === 0 ? (
        <Box>
          <Typography variant="h5">
            There is currently no admin found please create one!
          </Typography>
        </Box>
      ) : (
        <Box
          height="70vh"
          sx={{
            "& .MuiDataGrid-root": {
              border: "none",
            },
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
            },
            "& .name-column--cell": {
              color: colors.greenAccent[300],
            },
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: colors.redAccent[500],
              borderBottom: "none",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: colors.primary[400],
            },
            "& .MuiDataGrid-footerContainer": {
              borderTop: "none",
              backgroundColor: colors.redAccent[500],
            },
            "& .MuiCheckbox-root": {
              color: `${colors.greenAccent[200]} !important`,
            },
            "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
              color: `${colors.grey[100]} !important`,
            },
          }}
        >
          <DataGrid
            rows={subadmins}
            columns={columns}
            getRowId={(row) => row._id}
            components={{ Toolbar: GridToolbar }}
            pageSize={10}
          />
          <Box display="flex" justifyContent="center" mt="40px"></Box>
        </Box>
      )}
    </Box>
  );
};

export default SubAdminManagement;
