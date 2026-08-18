import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";

const RefundReports = () => {
  const [refundReport, setRefundReport] = useState([]);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  useEffect(() => {
    fetchRefundReport();
  }, []);

  const fetchRefundReport = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/reports/refund-report`);
      setRefundReport(response.data);
    } catch (error) {
      console.error("Error fetching refund report:", error);
    }
  };

  const columns = [
    { field: "refundId", headerName: "ID" },
    { field: "productName", headerName: "Product Name", flex: 1 },
    { field: "refundAmount", headerName: "Refund Amount", flex: 1 },
    { field: "reason", headerName: "Reason", flex: 1 },
    { field: "status", headerName: "Status", flex: 1 },
    { field: "requestedBy", headerName: "Requested By", flex: 1 },
    {
      field: "createdAt",
      headerName: "Creation Date",
      flex: 1,
      valueFormatter: (params) => {
        const date = new Date(params.value);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
      },
    },
  ];
  return (
    <Box m="20px">
      <Header title="REFUND REPORTS" subtitle="Managing the Refund reports" />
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
          rows={refundReport}
          columns={columns}
          getRowId={(row) => row.refundId}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default RefundReports;
