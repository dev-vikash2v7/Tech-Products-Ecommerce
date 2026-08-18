import React, { useEffect, useState } from "react";
import { Box, useTheme, Typography, Button, Modal, TextField } from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import PaidIcon from '@mui/icons-material/Paid';
import EditNoteIcon from '@mui/icons-material/EditNote';
import axios from "axios";
import { BASE_URL } from "../../config";

const Commission = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [open, setOpen] = useState(false);

  const [commissionValue, setCommissionValue] = useState("");
  const [subscription, setSubscription] = useState([]);
  const [updateId, setUpdateId] = useState("");


  useEffect(()=>{
    fetchData()
  },[])

  const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/subscription`);
      setSubscription(response.data || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const handleOpen = (id , commission) => {
    setOpen(true);
    setUpdateId(id)
    setCommissionValue(commission)
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCommissionChange = async () => {

    const index = subscription.findIndex(obj => obj._id === updateId);

    // If the object is found
    if (index !== -1) {
        // Update the object with the provided fields
        subscription[index] = { ...subscription[index], ...{commission : commissionValue} };

       await axios.put(`${BASE_URL}/subscription/update` ,{
        newCommission : commissionValue , 
        id : updateId
       })
       .then(res=>{
        console.log('updated')
      })
      .catch(err=>{
        console.log(err)
      })
    }
    setOpen(false)
  };


  return (
    <Box m="20px">
      <Header title="COMMISSION DETAILS" subtitle="commission tiers" />
      <Box
        gridColumn="span 3"
        // backgroundColor={colors.primary[400]}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {subscription.map(data => (


        <Box width="100%" height="200px" m="0 30px" backgroundColor={colors.primary[400]} borderRadius="10px" key={data._id}>
          <Box display="flex" flexDirection="column" alignItems="center" justifyContent="space-evenly" height="90%">
          <PaidIcon
                sx={{ color: colors.redAccent[500], fontSize: "26px" }}
              />
            <Box>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ color: colors.grey[100] }}
              >
                {data.name} - ${data.price}
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ color: colors.redAccent[600] }}>
              Commission Percentage : {data.commission}%
            </Typography>
            <Button
            sx={{
              backgroundColor: colors.redAccent[500],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
            }}
            onClick={() => handleOpen(data._id , data.commission)}
          >
            <EditNoteIcon sx={{ mr: "10px" }} />
            Edit Commission
          </Button>
          </Box>
         
        </Box>
        ))}


      
      </Box>
      {/* model goes here */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor:colors.primary[400],
            border: '2px solid #000',
            borderRadius : "5px",
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Commission Percentage
          </Typography>
          <TextField
            label="New Commission Percentage"
            variant="outlined"
            value={commissionValue}
            onChange={(e) => setCommissionValue(e.target.value)}
            sx={{ mt: 2 }}
          />
          <Button
            onClick={handleCommissionChange}
            variant="contained"
            sx={{
               mt: 3 ,
                ml: 2 ,
                bgcolor : colors.redAccent[500],
                color : colors.grey[100],
                borderRadius : 1
              }}
          >
                          {/* backgroundColor: colors.redAccent[500],
              color: colors.grey[100], */}
            Change
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default Commission;
