import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../config";
import axios from "axios";
import TimePeriod from "../global/TimePeriod";


const RefundsManagement = () => {
  const [refunds, setRefunds] = useState([]);
  const [filterRefunds ,  setFilterRefunds] = useState([]);

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/refunds`)
      .then((response) => {
        setRefunds(response.data);
        setFilterRefunds(response.data);
      })
      .catch((error) => {
        console.error("Error fetching refunds:", error);
      });
  }, []);

  const columns = [
    { field: "_id", headerName: "ID" },

    {
      field: "transactionId",
      headerName: "Product Title",
      flex: 1,
      valueGetter: (params) => {
        return params.row.transactionId?.productId.title;
      },
      cellClassName: "name-column--cell",
    },
    {
      field: "requestedBy",
      headerName: "Buyer Name",
      flex: 1,
      valueGetter: (params) => {
        return (
          params.row.requestedBy.firstName +
          " " +
          params.row.requestedBy.lastName
        );
      },
    },

    
    { field: "refundAmount",
    headerName: "Refund Amount", 
       flex: 1 
      },
    {
      field: "createdAt",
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
        const {firstName,lastName} = params.row?.transactionId?.productId?.userId || {}

        return  firstName ? firstName +' '+ lastName   : 'Not Available';
      },
    },
    { field: "status", headerName: "Status", flex: 1 },
  
  ];

  return (
    <Box m="20px">
      <Header title="REFUNDS MANAGEMENT" subtitle="Managing the Refunds" />

      
      <TimePeriod data = {refunds} setData={(data) => setFilterRefunds(data)} />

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
          rows={filterRefunds}
          columns={columns}
          getRowId={(row) => row._id}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default RefundsManagement;
