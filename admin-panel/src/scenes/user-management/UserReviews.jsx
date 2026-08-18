import React, { useEffect, useState } from "react";
import { Button, List, ListItem, ListItemText, TextField, Typography, useTheme } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { tokens } from "../../theme";
import axios from "axios";
import { BASE_URL } from "../../config";
import Header from "../../components/Header";



const axiosWithToken = (token) => {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json', // You may adjust the content type as per your API requirements
    },
  });
};




const OpenDialog = ({openReview , handleClose ,handleEditNote, item}) =>{
const theme = useTheme();
const [text,setText] = useState(item.review);

return(
  <Dialog open={openReview} onClose={handleClose}>
  <div style={{ backgroundColor: "#141b2d" }}>

  <DialogTitle style={{ color: '#ffffff' }}>Edit Review</DialogTitle>
        <DialogContent style={{ color: '#ffffff' }}>
          <TextField
            autoFocus
            margin="dense"
            id="note"
            label="Note..."
            type="text"
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
            InputProps={{
                sx: {
                  color: '#ffffff',
                  '& input': {
                    borderBottomColor: '#ffffff',
                  },
                  '& .Mui-focused': {
                    borderBottomColor: '#ffffff',
                  },
                },
              }}
          />
        </DialogContent>


    <DialogActions>
      <Button
        variant="contained"
        sx={{
          marginTop: "20px",
          height: "50px",
          width: "200px",

          borderRadius: "10px",
          backgroundColor: tokens(theme.palette.mode).redAccent[500],
          "&:hover": {
            backgroundColor: tokens(theme.palette.mode).redAccent[400],
          },
        }}
        onClick={handleClose}
      >
        Cancel
      </Button>
    
        <Button
        variant="contained"
        sx={{
          marginTop: "20px",
          height: "50px",
          width: "200px",
          borderRadius: "10px",
          marginRight: "20px",
          backgroundColor: tokens(theme.palette.mode).primary[500],
          "&:hover": {
            backgroundColor: tokens(theme.palette.mode).primary[400],
          },
        }}
        onClick={()=> handleEditNote(item._id , text)}
      >
        Edit
      </Button>
     
    </DialogActions>
  </div>
</Dialog>
)
}

const UserReviews = ({ id }) => {

    const [ reviewList  , setReviewList  ] = useState([])
    const accessToken = localStorage.getItem("accessToken");


    async function fetch(){
      const apiUrl = `/product-review/user-reviews/`+id;

   const res =   await  axiosWithToken(accessToken).get(apiUrl )

   setReviewList(res.data.data);

  }
    
    useEffect(()=>{
        fetch()
    },[])



  const theme = useTheme();
  const [openReview, setOpenReview] = useState(false);





  const handleEditReview =async (id  , newreview) => {

    console.log('handledit ' , id,newreview)
    const apiUrl = `/product-review/reviews/${id}`;
    const requestData = {
        review: newreview
      }

  await  axiosWithToken(accessToken).put(apiUrl, requestData)
      .then((response) => {
        reviewList.map(item => {
          if(item._id == id){
            item.review  = newreview
            return
          }
        })
        setReviewList(reviewList)
      })

      .catch((error) => {
        console.log('Error editing review', error);
      });
      setOpenReview(false)
  };










  const handleDeleteReview =async (id) => {
    const apiUrl = `/product-review/reviews/${id}`;

   await axiosWithToken(accessToken).delete(apiUrl)
      .then((response) => {
        let newd = reviewList.filter(item => item._id != id)
        setReviewList(newd)
      })
      .catch((error) => {
        console.log('Error deleting review', error);
      });

      setOpenReview(false)
  };


  return (

  reviewList.length == 0 ? <></> : 



 <>

      <Typography


       style={{ marginTop: "20px", marginBottom: "20px", fontWeight: "bold"  , marginLeft : '15px'}}
     >
     <Header
       title="User Reviews"/>

       </Typography>



<List style={{maxHeight:"500px" , overflowY:"auto" , marginTop:"10px", boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)"}}>

      
{ reviewList?.map((item) => (

  <ListItem key={item._id}>
       <OpenDialog openReview={openReview} handleClose={()=>setOpenReview(false)} handleEditNote={handleEditReview} item={item}/>

            <ListItemText primary={item.review} />

            <Button
              variant="contained"
              sx={{
                marginTop: "20px",
                height: "50px",
                width: "200px",
                borderRadius: "10px",
                marginRight:"10px",
                marginLeft: "20px",
                backgroundColor: tokens(theme.palette.mode).primary[500],
                "&:hover": {
                  backgroundColor: tokens(theme.palette.mode).primary[400],
                },
              }}
              onClick={()=>{setOpenReview(true) }}
            >
              Edit
            </Button>
            <Button
              variant="contained"
              sx={{
                marginTop: "20px",
                height: "50px",
                width: "200px",
                borderRadius: "10px",
                backgroundColor: tokens(theme.palette.mode).redAccent[500],
                "&:hover": {
                  backgroundColor: tokens(theme.palette.mode).redAccent[400],
                },
              }}
              onClick={()=>handleDeleteReview(item._id)}
            >
              Delete
            </Button>
    </ListItem>
    ))}

    </List>
    </>
  );
};

export default UserReviews;
