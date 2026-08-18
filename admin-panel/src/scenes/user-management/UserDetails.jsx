import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../../config";
import { Box, Button, List, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import TransactionTable from "./TransactionTable";
import ProductTable from "./ProductTable";
import UserNotes from "./UserNotes";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import LoadingIcon from "../global/LoadingIcon";
import UserReviews, { OpenDialog } from "./UserReviews";



const UserDetails = () => {


  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const [openNotes, setOpenNotes] = useState(false);
  const [selectedNote, setSelectedNote] = useState({})
  const [noteList , setNoteList] = useState([])
  const theme = useTheme();
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [subscribe, setSubscribe] = useState(null);
  const [loading, setLoading] = useState(true);

  const [item, setItem] = useState();
  const [openReview, setOpenReview] = useState(false);


  const placeholderImage = "https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png";

  const fetchTransactions = async ()=>{
   await axios
    .get(`${BASE_URL}/transactions/user/${id}`)
    .then((response) => {
      setTransactions(response.data);
    })
    .catch((error) => {
      console.error("Error getting transaction :", error);
    });
  }

  const accessToken = localStorage.getItem("accessToken");


  
const axiosWithToken = (token) => {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json', // You may adjust the content type as per your API requirements
    },
  });
};


  
  const handleEditReview = (id  , newreview) => {
    const apiUrl = `/product-review/reviews/update/${id}`;

    const requestData = {
      review: {
        title: newreview
      }
    };

    axiosWithToken(accessToken).put(apiUrl, requestData)
      .then((response) => {
        console.log('REVIEW EDITED', response.data);
        fetch()
      })
      .catch((error) => {
        console.log('Error editing review', error);
      });
  };



  
  const fetchProducts = async ()=>{
     await axios
      .get(`${BASE_URL}/product/user/${id}`)
      .then((response) => {
        setProducts( response.data);
      })
      .catch((error) => {
        console.error("Error getting transaction :", error);
      });
  }




  // const fetchSubscription = async ()=>{
  //    await axios
  //     .get(`${BASE_URL}/admin/user/${id}/getSubscription`)
  //     .then((response) => {
  //       setSubscribe( response.data);
  //     })
  //     .catch((error) => {
  //       console.error("Error getting transaction :", error);
  //     });
  // }




  const fetchUserDetails = async ()=>{
     await axios
     .get(`${BASE_URL}/admin/users/${id}`)
     .then((response) => {
       setUser(response.data);
      //  console.log('user details  ' ,  response.data)
       setNoteList(response.data.notes)
       setIsBlocked(response.data.isBlocked);

       if(response.data.subscriptionID){
         setSubscribe( response.data.subscriptionID.name);
       }

     })
     .catch((error) => {
       console.error("Error fetching user details:", error);
     });
  }



  useEffect(() => {
    setLoading(true)
    fetchUserDetails()
    fetchTransactions()
    fetchProducts()
    setLoading(false)

  }, [id]);



  const handleBlockUser = () => {
    const action = isBlocked ? "unblock" : "block";
    axios
      .put(`${BASE_URL}/admin/users/${id}/${action}`, {})
      .then((response) => {
        setUser(response.data);
        setIsBlocked(!isBlocked);
      })
      .catch((error) => {
        console.error(`Error ${action}ing user:`, error);
      });
  };

  const handleDeleteUser = (uId) => {
    const apiUrl = `${BASE_URL}/user/deleteNote`;
    let newlist= noteList.filter((ele)=>ele._id!==uId)
    setNoteList(newlist)

    const requestData = {
      userId: id,
      noteId : uId
    };
    axios.post(apiUrl, requestData, {
    })
      .then((response) => {
        console.log('NOTED DELETED', response.data);
      })
      .catch((error) => {
        console.log('Error adding notes', error);
      });
  };

  const handleUserNote = () => {
    setOpenNotes(true);
    setSelectedNote('')
  };

  const handleClose = () => {
    setOpenNotes(false);
  };

  const handleEditNotes = (item) =>{
    setSelectedNote(item);
    setOpenNotes(true);
  }

  
  return (
    loading ?  <LoadingIcon/> :

    
    <Box m="20px">
      <Header title="User Details" />


      <Box display="flex">
        <Box
          style={{
            border: "1px solid #9f0000",
            borderRadius: "10px",
            width: "200px",
            height: "200px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {user && user.profileImageUrl ? (
            <img
              src={user.profileImageUrl}
              alt="User"
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <img
              src={placeholderImage}
              alt="User Placeholder"
              style={{
                width: "190px",
                height: "190px",
                resizeMode: "contain",
                borderRadius: "10px",
              }}
            />
          )}
        </Box>
        <Box>
          <Typography
            style={{
              marginLeft: "20px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {user && user.firstName} {user && user.lastName}
          </Typography>
          <Typography
            style={{
              marginLeft: "20px",
              marginTop: "10px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {user && user.email}
          </Typography>
          <Typography
            style={{
              marginLeft: "20px",
              marginTop: "10px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {user && user.phone}
          </Typography>
          <Box display="flex">
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
              }}
              variant="h5"
              fontWeight="bold"
            >
              isBlocked:
            </Typography>
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
                color: isBlocked ? "red" : "green",
              }}
              variant="h5"
              fontWeight="bold"
            >
              {user && user.isBlocked ? "Yes" : "No"}
            </Typography>
          </Box>
       
          <Box display="flex">
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
              }}
              variant="h5"
              fontWeight="bold"
            >
              isVerified:
            </Typography>
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
                color: user && user.isVerified ? "green" : "red",
              }}
              variant="h5"
              fontWeight="bold"
            >
              {user && user.isVerified ? "Yes" : "No"}
            </Typography>
          </Box>



          <Box display="flex">
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
              }}
              variant="h5"
              fontWeight="bold"
            >
              Subscription :
            </Typography>
            <Typography
              style={{
                marginLeft: "20px",
                marginTop: "10px",
                color: user && user.isVerified ? "green" : "red",
              }}
              variant="h5"
              fontWeight="bold"
            >
              {subscribe ? subscribe : 'Free Tier User'}
            </Typography>
          </Box>









        </Box>
      </Box>

      
      <Box display="flex" justifyContent="center">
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
          onClick={handleUserNote}
        >
          Add notes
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
          onClick={handleBlockUser}
        >
          {isBlocked ? "Unblock User" : "Block User"}
        </Button>
        <Button
          variant="contained"
          sx={{
            marginTop: "20px",
            height: "50px",
            width: "200px",
            borderRadius: "10px",
            marginLeft: "20px",
            backgroundColor: tokens(theme.palette.mode).primary[500],
            "&:hover": {
              backgroundColor: tokens(theme.palette.mode).primary[400],
            },
          }}
          onClick={handleDeleteUser}
        >
          Delete user
        </Button>
      </Box>





      {/* this is the user note model component */}



      {openNotes && (
        <UserNotes openNotes={openNotes} handleClose={handleClose} initialNote={selectedNote} id = {id} setNoteList = {setNoteList} noteList={noteList}/>
      )}
      {/* this is the list that show the notes */}








{noteList.length !== 0 && <>

       <Typography
        style={{ marginTop: "20px", marginBottom: "20px", fontWeight: "bold"  , marginLeft : '15px'}}
      >
      <Header
        title="User Notes"
        
      />
      </Typography>


      <List style={{maxHeight:"500px" , overflowY:"auto" , marginTop:"10px", boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)"}}>

        {noteList?.map((item) => (
          <ListItem key={item._id}>
            <ListItemText primary={item.title} />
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
              onClick={()=>handleEditNotes(item)}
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
              onClick={()=>handleDeleteUser(item._id)}
            >
              Delete
            </Button>
          </ListItem>
        ))}
      </List>
      </>
}





<UserReviews id={id} setItem={setItem} setOpenReview={setOpenReview}/>












      <TransactionTable transactions={transactions}/>
      <ProductTable products={products}/>
    </Box>
  );
};

export default UserDetails;
