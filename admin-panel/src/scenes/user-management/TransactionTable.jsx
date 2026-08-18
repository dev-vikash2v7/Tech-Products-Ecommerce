import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import { useEffect, useState } from "react";

const TransactionTable = ({transactions}) => {

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "_id", headerName: "ID" },

    {
      field: "productId",
      headerName: "Product Title",
      flex: 1,
      valueGetter: (params) => {
        return params.row.productId.title;
      },
      cellClassName: "name-column--cell",
    },

    
    
    {
      field: "amount",
        headerName: "Amount", 
        flex: 1
       },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (params) => {
        const date = new Date(params.value);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        
        return `${day}-${month}-${year}`;
      },
    },
    {
      field: "seller",
      headerName: "Seller Name",
      flex: 1,
      valueGetter: (params) => {
        return params.row.sellerName  || 'Not Available';
      },
    },
    { field: "status", headerName: "Status", flex: 1 },
  ];

  return (
    <Box m="20px">
      <Header
        title="Your Transactions"
      />

      <Box
        m="30px 0 0 0"
        height="45vh"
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
          rows={transactions}
          columns={columns}
          getRowId={(row) => row._id}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default TransactionTable;
