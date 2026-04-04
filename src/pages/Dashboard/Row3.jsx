import { Stack, Paper, Typography, useTheme } from "@mui/material";
import React from "react";
import Pie from "../../pages/PieChart/pie";
import Bar from "../BarChart/bar";
import Map from "../Map/Map";

export default function Row3() {
  const theme = useTheme();

  return (
    <Stack
      sx={{
        display: "flex",
        flexWrap: "wrap",
        margint: "1.4",
        gap: 1.5,
        flexDirection: "row",
        // border: "2px solid red",
      }}
    >
      {/* marginY={1.4} gap={1.5} display={"flex"} direction={"row"} flexWrap={"wrap"} */}
      <Paper
        sx={{
          flexGrow: 1,
          minWidth: "300px",
          width: "28%",
          justifyItems: "center",
        }}
      >
        <Typography
          color={theme.palette.secondary.main}
          sx={{ padding: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight="600"
        >
          Campaign
        </Typography>

        <Pie isDashboard={true} />

        <Typography variant="h6" align="center" sx={{ mt: "15px" }}>
          $48,352 revenue generated
        </Typography>
        <Typography variant="body2" px={0.7} pb={3} align="center">
          Includes extra misc expenditures and costs
        </Typography>
      </Paper>

      <Paper
        sx={{
          minWidth: "400px",
          width: "28%",
          flexGrow: 1,
          justifyItems: "center",
        }}
      >
        <Typography
          color={theme.palette.secondary.main}
          variant="h6"
          fontWeight="600"
          sx={{ padding: "30px 30px 0 30px" }}
        >
          Sales Quantity
        </Typography>

        <Bar isDashboard={true}/>
      </Paper>

      <Paper
        sx={{
          minWidth: "300px",
          width: "28%",
          flexGrow: 1,
          // justifyItems: "center",
        }}
      >
        
        <Map isDashboard={true}/>
      </Paper>
    </Stack>
  );
}
