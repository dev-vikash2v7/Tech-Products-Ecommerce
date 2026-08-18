import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
import useMediaQuery from "@mui/material/useMediaQuery";
import { tokens } from "../../theme";
import { Formik } from "formik";

const TermsCondition = () => {
  const [url, setUrl] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isNonMobile = useMediaQuery("(min-width:600px)");

  useEffect(() => {
    axios
      .get(`${BASE_URL}/terms-and-conditions`)
      .then((response) => {
        setUrl(response.data.url);
      })
      .catch((error) => {
        console.error("Error fetching terms and conditions:", error);
      });
  }, []);

  const handleEditClick = () => {
    setIsEditing(true);
    setNewUrl(url);
  };

  const handleSaveClick = () => {
    axios
      .put(`${BASE_URL}/terms-and-conditions`, { url: newUrl })
      .then(() => {
        setUrl(newUrl);
        setIsEditing(false);
      })
      .catch((error) => {
        console.error("Error updating terms and conditions:", error);
      });
  };

  const handleCancelClick = () => {
    setIsEditing(false);
  };
  return (
    <Box m="20px">
      <Header
        title="TERMS AND CONDITIONS"
        subtitle="Managing the Terms and Conditions"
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
                    label="Url"
                    onBlur={handleBlur}
                    onChange={(e) => setNewUrl(e.target.value)}
                    value={newUrl}
                    name="newUrl"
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
              Url:
            </Typography>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: "20px",
                height: "50px",
                textAlign: "center",
                fontSize: "30px",
                marginLeft: "20px",
                textDecoration: "none",
                color: "#fff",
                background: "#9f0000",
                paddingRight: "10px ",
                paddingLeft: "10px",
                borderRadius: "5px",
                display: "inline-block",
                transition: "background 0.3s",
                fontWeight: "bold",
              }}
            >
              {url}
            </a>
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
              Edit Url
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

const initialValues = {
  newUrl: "",
};

export default TermsCondition;
