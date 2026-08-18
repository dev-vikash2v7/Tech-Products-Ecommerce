import {
  Box,
  Button,
  IconButton,
  Popover,
  TextField,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

const ManageCategories = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const open = Boolean(anchorEl);

  useEffect(() => {
    fetchCategories();
  }, []);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    setCategoryImage(selectedFile);
  };

  const fetchCategories = () => {
    axios
      .get(`${BASE_URL}/categories`)
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  };

  const handleAddCategory = () => {
    if (newCategory.trim() !== "") {
      axios
        .post(`${BASE_URL}/categories`, { name: newCategory })
        .then(() => {
          setNewCategory("");
          fetchCategories();
        })
        .catch((error) => {
          console.error("Error adding category:", error);
        });
    }
  };

  const columns = [
    { field: "_id", headerName: "ID" },
    { field: "name", headerName: "Name", flex: 1 },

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
                backgroundColor: tokens(theme.palette.mode).redAccent[500],
              },
            }}
            onClick={handlePopoverOpen}
          >
            Actions
          </Button>
          <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handlePopoverClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
          >
            <Box>
              <Button
                sx={{
                  backgroundColor: tokens(theme.palette.mode).primary[500],
                  "&:hover": {
                    backgroundColor: tokens(theme.palette.mode).primary[400],
                  },
                }}
                variant="contained"
              >
                Edit
              </Button>
              <Button
                sx={{
                  backgroundColor: tokens(theme.palette.mode).primary[500],
                  "&:hover": {
                    backgroundColor: tokens(theme.palette.mode).primary[400],
                  },
                }}
                variant="contained"
              >
                Delete
              </Button>
            </Box>
          </Popover>
        </>
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header
        title="CATEGORIES MANAGEMENT"
        subtitle="Creating new categories"
      />

      <Box
        sx={{
          backgroundColor: colors.primary[400],
          borderRadius: "10px",
          paddingRight: "20px",
          paddingLeft: "20px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <TextField
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Add new categories"
            sx={{
              backgroundColor: colors.primary[400],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              width: "50%",
            }}
          />
          <TextField
            type="file"
            accept="image/*"
            id="categoryImage"
            onChange={handleImageChange}
            style={{
              marginLeft: "20px",
              width: "50%",
            }}
          />
        </Box>

        <Box
          sx={{
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          }}
        >
          <Button
            sx={{
              backgroundColor: colors.redAccent[500],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              marginTop: "20px",
              marginBottom: "10px",
            }}
            onClick={handleAddCategory}
          >
            Add Category
          </Button>
        </Box>
      </Box>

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
          pageSize={10}
          rows={categories}
          columns={columns}
          getRowId={(row) => row._id}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default ManageCategories;
