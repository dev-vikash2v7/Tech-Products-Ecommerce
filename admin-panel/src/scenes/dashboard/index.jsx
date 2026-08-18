import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import CurrencyPoundOutlinedIcon from "@mui/icons-material/CurrencyPoundOutlined";
import Header from "../../components/Header";
import StatBox from "../../components/StatBox";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import LineChart from "../../components/LineChart";
import TimePeriod from "./TimePeriod";
import MonthYearInterval from "./MonthYearInterval";


const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState({
    userCount: 0,
    productCount: 0,
    transactionCount: 0,
    refundCount: 0
  });
  const [lineData, setLineData] = useState([]);
  const [filterLineData, setFilterLineData] = useState([]);

  const [userLineData, setUserLineData] = useState([]);
  const [filterUserLineData, setFilterUserLineData] = useState([]);

  
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);


  
  // Function to handle year selection
  // const currentYear = new Date().getFullYear();
  // const [selectedYear, setSelectedYear] = useState(currentYear.toString() );

  // const years = Array.from({ length: currentYear - 2021 + 1 }, (_, index) => 2021 + index);

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr',
    'May', 'June', 'July', 'Aug',
    'Sep', 'Oct', 'Nov', 'Dec',
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);
  
  
  // const handleYearChange = (event) => {
  //   setSelectedYear(event.target.value);
  // };



  // useEffect(() => {

  //   let current_data = userLineData.filter(data => data.year.toString() == selectedYear )
  //   let new_data = []

  //   months.map((monthName, index) => {
  //     // Find the corresponding data for the current month
  //     const monthData = current_data.find(data => data.month === (index + 1) && data.year.toString() == selectedYear );
  //     new_data.push({
  //       month : monthName,
  //       total_buyers : monthData?.total_buyers || 0,
  //       total_products : monthData?.total_products || 0,
  //     })
  //   })

  //   setFilterUserLineData(new_data)

  // }, [selectedYear , userLineData]);



  
  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/dashboard/dashboard-data`);
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };



  useEffect(() => {
    // Define the URL
    const apiUrl = `${BASE_URL}/transactions/getDailyTransactions`;
    axios.get(apiUrl)
      .then(response => {
        setLineData(response.data);
        setFilterLineData(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });


    const url = `${BASE_URL}/transactions/getMonthlyTransactions`;
    axios.get(url)
      .then(response => {
        setUserLineData(response.data);
        console.log('reeeee' , response.data)
        setFilterUserLineData(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
    }, []);


    
    let transaction_data = [
      {
        id:"Transactions",
        color: tokens("dark").redAccent[200],
        data: filterLineData.map(item => ({
          x: item.date_of_transaction,
          y: item.amount // number of transactions at the specific date
        }))
      },
    ]
  
    let user_product_data = [
      {
        id:"Users",
        color: tokens("dark").greenAccent[500],
        data: filterUserLineData.map(item => ({
          x:  months[item.month-1]+ ' ' + item.year,
          y: item.total_buyers  //number of users
        }))
      },
      {
        id:"Products",
        color: tokens("dark").blueAccent[300],
        data: filterUserLineData.map(item => ({
          x: months[item.month-1] + ' ' + item.year,
          y: item.total_products //number of products sells that date
        }))
      },
     
    ]



    
  
    

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />
        <Box>
          <Button
            sx={{
              backgroundColor: colors.redAccent[500],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
            }}
          >
            <DownloadOutlinedIcon sx={{ mr: "10px" }} />
            Download Reports
          </Button>
        </Box>
      </Box>
      {/* GRID & CHARTS */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="140px"
        gap="20px"
      >
        {/* ROW 1 */}
        <Box
          gridColumn="span 4"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={dashboardData.userCount}
            subtitle="Total Users"
            progress={dashboardData.userCount / 100}
            increase={dashboardData.userCount / 100 + "%"}
            icon={
              <PeopleOutlinedIcon
                sx={{ color: colors.redAccent[500], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 4"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={dashboardData.productCount}
            subtitle="Total Products"
            progress={dashboardData.productCount / 100}
            increase={dashboardData.productCount / 100 + "%"}
            icon={
              <Inventory2OutlinedIcon
                sx={{ color: colors.redAccent[500], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 4"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={dashboardData.transactionCount}
            subtitle="Total Transactions"
            progress={dashboardData.transactionCount / 100}
            increase={dashboardData.transactionCount / 100 + "%"}
            icon={
              <ReceiptOutlinedIcon
                sx={{ color: colors.redAccent[500], fontSize: "26px" }}
              />
            }
          />
        </Box>
        













        <Box
          gridColumn="span 12"
          gridRow="span 6"
          backgroundColor={colors.primary[400]}
        >
        
            <Box mt='10px' ml={'10px'}>
            <TimePeriod data = {lineData} setData={(data) => setFilterLineData(data)} />
            </Box>


          {/* Transactions Graph */}
          <Box
            mt="20px"
            p="0 30px"
            display="flex "
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                variant="h3"
                fontWeight="600"
                color={colors.grey[100]}
                
              >
                Revenue Generated
              </Typography>
              <Typography
                variant="h3"
                fontWeight="bold"
                // color={colors.redAccent[600]}
              >
                £ {filterLineData.reduce((sum , obj) => sum + obj.amount , 0)}
              </Typography>
            </Box>
            <Box>
              <IconButton>
                <DownloadOutlinedIcon sx={{ fontSize: "26px" }} />
              </IconButton>
            </Box>
          </Box>







          <Typography
                variant="h4"
                fontWeight="600"
                color={colors.grey[100]}
                marginTop={'20px'}
                marginLeft={'15px'}
              >
                Transactions Graph
              </Typography>

              <Box mt='10px' ml={'10px'}>
            <TimePeriod data = {lineData} setData={(data) => setFilterLineData(data)} />
            </Box>

          <Box height="300px" m="-20px 0 0 0">
            <LineChart isDashboard={true}  mydata={transaction_data}/>
          </Box>




          <Typography
                variant="h4"
                fontWeight="600"
                color={colors.grey[100]}
                marginTop={'20px'}
                marginLeft={'15px'}
              >
                User and Product Graph
              </Typography>

              <Box mt='10px' ml={'10px'}>
            <MonthYearInterval data = {userLineData} setData={(data) => setFilterUserLineData(data)} />
            </Box>


          <Box height="300px" m="-20px 0 0 0">
            <LineChart isDashboard={true}  mydata={user_product_data}/>
          </Box>

        </Box> 
        </Box> 
    </Box>
  );
};

export default Dashboard;
