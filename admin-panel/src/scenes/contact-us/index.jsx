import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
import useMediaQuery from "@mui/material/useMediaQuery";
import { tokens } from "../../theme";
import { Formik } from "formik";

const ContactUs = () => {
  const [email, setEmail] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isNonMobile = useMediaQuery("(min-width:600px)");

  useEffect(() => {
    axios
      .get(`${BASE_URL}/contact-us`)
      .then((response) => {
        setEmail(response.data.email);
      })
      .catch((error) => {
        console.error("Error fetching privacy policy:", error);
      });
  }, []);

  const handleEditClick = () => {
    setIsEditing(true);
    setNewEmail(email);
  };

  const handleSaveClick = () => {
    axios
      .put(`${BASE_URL}/contact-us`, { email: newEmail })
      .then(() => {
        setEmail(newEmail);
        setIsEditing(false);
      })
      .catch((error) => {
        console.error("Error updating contact us:", error);
      });
  };

  const handleCancelClick = () => {
    setIsEditing(false);
  };
  return (
    <Box m="20px">
      <Header
        title="CONTACT US"
        subtitle="If you have any query contact us on our email"
      />
      {isEditing ? (
        <Box
          sx={{
            height: "30vh",
            width: "100%",
            borderRadius: "10px",
            backgroundColor: colors.primary[400],
          }}
        >
          <Typography
            style={{
              marginLeft: "20px",
              paddingTop: "20px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            Url
          </Typography>
          <Formik onSubmit={handleSaveClick} initialValues={initialValues}>
            {({ handleBlur }) => (
              <form>
                <Box
                  display="grid"
                  gap="30px"
                  marginTop="20px"
                  marginLeft="20px"
                  marginRight="20px"
                  gridTemplateColumns="repeat(4, minmax(0, 1fr))"
                  sx={{
                    "& > div": {
                      gridColumn: isNonMobile ? undefined : "span 4",
                    },
                  }}
                >
                  <TextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Email"
                    onBlur={handleBlur}
                    onChange={(e) => setNewEmail(e.target.value)}
                    value={newEmail}
                    name="newEmail"
                    sx={{ gridColumn: "span 4" }}
                  />
                </Box>
                <Box display="flex" justifyContent="center" mt="40px">
                  <Button
                    variant="contained"
                    sx={{
                      marginTop: "10px",
                      height: "50px",
                      width: "300px",
                      borderRadius: "10px",
                      backgroundColor: tokens(theme.palette.mode)
                        .redAccent[500],
                      "&:hover": {
                        backgroundColor: tokens(theme.palette.mode)
                          .redAccent[400],
                      },
                    }}
                    onClick={handleSaveClick}
                  >
                    Save
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      marginTop: "10px",
                      marginLeft: "20px",
                      height: "50px",
                      width: "300px",
                      borderRadius: "10px",
                      backgroundColor: tokens(theme.palette.mode).primary[500],
                      "&:hover": {
                        backgroundColor: tokens(theme.palette.mode)
                          .primary[400],
                      },
                    }}
                    onClick={handleCancelClick}
                  >
                    Cancel
                  </Button>
                </Box>
              </form>
            )}
          </Formik>
        </Box>
      ) : (
        <Box
          sx={{
            height: "25vh",
            width: "100%",
            borderRadius: "10px",
            backgroundColor: colors.primary[400],
          }}
        >
          <Box display="flex" alignItems="center" justifyContent="center">
            <Typography
              style={{
                marginLeft: "20px",
                paddingTop: "20px",
              }}
              variant="h3"
              fontWeight="bold"
            >
              Email:
            </Typography>
            <Typography
              style={{
                marginLeft: "20px",
                paddingTop: "20px",
              }}
              variant="h3"
              fontWeight="bold"
            >
              {email}
            </Typography>
          </Box>
          <Box display="flex" justifyContent="center" mt="40px">
            <Button
              variant="contained"
              sx={{
                marginTop: "10px",
                height: "50px",
                width: "500px",
                borderRadius: "10px",
                backgroundColor: tokens(theme.palette.mode).redAccent[500],
                "&:hover": {
                  backgroundColor: tokens(theme.palette.mode).redAccent[400],
                },
              }}
              onClick={handleEditClick}
            >
              Edit Email
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

const initialValues = {
  newEmai: "",
};

export default ContactUs;
