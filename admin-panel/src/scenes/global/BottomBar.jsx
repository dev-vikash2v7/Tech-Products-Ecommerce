import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";

const BottomBar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="50px"
    >
      <Typography
        sx={{
          marginLeft: "20px",
        }}
        variant="body1"
      >
        2023© TechOut
      </Typography>
    </Box>
  );
};

export default BottomBar;
