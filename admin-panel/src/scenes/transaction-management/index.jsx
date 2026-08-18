import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../config";
import axios from "axios";
import TimePeriod from "../global/TimePeriod";

const TransactionManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [filterTransactions, setFilterTransactions] = useState([]);

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);



  useEffect(() => {
    axios
      .get(`${BASE_URL}/transactions`)
      .then((response) => {
        setTransactions(response.data);
        setFilterTransactions(response.data);
        response.data.forEach(item=>console.log(item.status))
      })
      .catch((error) => {
        console.error("Error fetching transactions:", error);
      });
  }, []);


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
      field: "buyerId",
      headerName: "Buyer Name",
      flex: 1,
      valueGetter: (params) => {
        return params.row.buyerId.firstName + " " + params.row.buyerId.lastName;
      },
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
        const {firstName,lastName} = params.row.productId?.userId || {}

        return  firstName ? firstName +' ' + lastName   : 'Not Available';
        

        // return  typeof(params.row.productId.userId) == 'object'  ? (params.row.productId.userId.firstName + params.row.productId.userId.lastName)   : 'Not Available';
      },
    },


    { field: "status", headerName: "Status", flex: 1 },

    {
      field: "sellerId",
      headerName: "Seller Name",
      flex: 1,
      valueGetter: (params) => {
        return params.row.productId.userId.firstName + " " + params.row.productId.userId.lastName;
      },
    },

    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => {
        return (
          <select
            value={params.row.status}
            onChange={(e) => handleStatusChange(params.row, e.target.value)}
          >
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        );
      },
    },
  ];

  return (
    <Box m="20px">
      <Header
        title="TRANSACTIONS MANAGEMENT"
        subtitle="Managing the Transactions"
      />

      <TimePeriod data = {transactions} setData={(data) => setFilterTransactions(data)} />

      <Box
        m="40px 0 0 0"
        height="75vh"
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
          rows={filterTransactions}
          columns={columns}
          getRowId={(row) => row._id}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default TransactionManagement;
