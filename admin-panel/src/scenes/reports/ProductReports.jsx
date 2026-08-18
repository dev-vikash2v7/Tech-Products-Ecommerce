import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";

const ProductReports = () => {
  const [topSellingProducts, setTopSellingProducts] = useState([]);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  useEffect(() => {
    fetchTopSellingProducts();
  }, []);

  const fetchTopSellingProducts = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/reports/top-selling-products`
      );
      setTopSellingProducts(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching top selling products report:", error);
    }
  };
  const rowsWithIndex = topSellingProducts.map((item, index) => ({
    ...item,
    id: index + 1, // Assign the index + 1 as the id
  }));

  const columns = [
    { field: "id", headerName: "ID" },
    { field: "product", headerName: "Product", flex: 1 },
    { field: "totalSales", headerName: "Total Sales", flex: 1 },
  ];
  return (
    <Box m="20px">
      <Header title="PRODUCT REPORTS" subtitle="Managing the Product reports" />
      <Box
        m="40px 0 0 0"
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
          rows={rowsWithIndex}
          columns={columns}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default ProductReports;
