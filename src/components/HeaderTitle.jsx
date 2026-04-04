import { Box, Typography, useTheme } from "@mui/material";
import React from "react";

export default function HeaderTitle({ title, isdashboard = false }) {
  const theme = useTheme();

  return (
    <div>
      <Box
        sx={{
          marginLeft: "40px",
          marginTop: isdashboard ? 0 : "40px",
          userSelect: "none",
          marginBottom: isdashboard ? 0 : "30px",
        //   border: "2px solid red",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: theme.palette.info.light,
            fontWeight: "bold",
            letterSpacing: 1.7,
          }}
        >
          {title}
        </Typography>
        <Typography variant="body1" textTransform={"lowercase"}>
          {" "}
          Welcome to your {title}
        </Typography>
      </Box>
    </div>
  );
}
