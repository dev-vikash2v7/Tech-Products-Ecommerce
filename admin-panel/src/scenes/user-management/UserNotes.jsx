import React, { useState } from "react";
import { Button,useTheme } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { tokens } from "../../theme";
import axios from "axios";
import { BASE_URL } from "../../config";

const UserNotes = ({ openNotes, handleClose , initialNote ,id , setNoteList , noteList}) => {

  const theme = useTheme();
  const [note, setNote] = useState(initialNote.title);

  const handleAddNote = () => {
    // Implement your logic to add the note here
    
  
    const apiUrl = `${BASE_URL}/user/addNote`;
  
    const requestData = {
      note: {
        title : note
      },
      userId: id,
    };
  
    axios.post(apiUrl, requestData, {
    })
      .then((response) => {
        console.log('NOTED ADDED', response.data);
        setNoteList(response.data)
        handleClose();
      })
      .catch((error) => {
        console.log('Error adding notes', error);
      });
  };
  const handleEditNote = () =>{
    const apiUrl = `${BASE_URL}/user/editNote`;
    const noteIndex = noteList.findIndex((note) => note._id === initialNote._id);
    initialNote.title = note;
    noteList[noteIndex] = initialNote;
  
    const requestData = {
      note: {
        title : note
      },
      userId: id,
      noteId : initialNote._id
    };
  
    axios.post(apiUrl, requestData, {
    })
      .then((response) => {
        console.log('NOTED EDITED', response.data);
        // setNoteList(response.data)
        handleClose();
      })
      .catch((error) => {
        console.log('Error adding notes', error);
      });
  }
  return (
    <Dialog open={openNotes} onClose={handleClose}>
      <div style={{ backgroundColor: "#141b2d" }}>
        <DialogTitle style={{ color: '#ffffff' }}>Add Note</DialogTitle>
        <DialogContent style={{ color: '#ffffff' }}>
          <DialogContentText>Enter your note:</DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            id="note"
            label="Note..."
            type="text"
            fullWidth
            value={note}
            onChange={(e) => setNote(e.target.value)}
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
          {
            initialNote ?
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
            onClick={handleEditNote}
          >
            Edit
          </Button>
          :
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
          onClick={handleAddNote}
        >
          Add
        </Button>
          }
         
         
        </DialogActions>
      </div>
    </Dialog>
  );
};

export default UserNotes;
