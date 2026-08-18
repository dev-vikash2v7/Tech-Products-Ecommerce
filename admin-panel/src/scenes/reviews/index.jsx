import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";

const Reviews = () => {
  const [userActivity, setUserActivity] = useState([]);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  useEffect(() => {
    fetchUserEngagementReport();
  }, []);

  const fetchUserEngagementReport = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/reviews`);
      console.log('resp : data' , response.data)
      setUserActivity(response.data);
    } catch (error) {
      console.error("Error fetching user engagement report:", error);
    }
  };


  return (
    <Box m="20px">
      <Header title="USER REPORTS" subtitle="Reviews" />
     
    </Box>
  );
};

export default Reviews;
