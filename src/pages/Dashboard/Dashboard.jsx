import React from "react";
import { Button, Box, Stack, Typography, useTheme } from "@mui/material";
import { DownloadOutlined } from "@mui/icons-material";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
import HeaderTitle from "../../components/HeaderTitle";

export default function Dashboard(title) {
    const theme=useTheme()

  return (
    <div
    //  style={{width:"90%",margin:"auto",maxWidth:"75%",overflow:"hidden",border: '2px solid red'}}
     >


      <Box
        sx={{
          display: "flex",
          width: "70%",
          justifyContent: "space-between",
          margin: "auto",
          mt:"40px",
          // border: '2px solid red'
        }}
      >
        <div><HeaderTitle title={"Dashboard"} isdashboard={true}/></div>

        <Button
          variant="contained"
          sx={{ padding: "6px 8px", textTransform: "capitalize",height:"60px" }}
        >
          <DownloadOutlined />
          {/* startIcon={<DownloadOutlined />} // الطريقة الأنظف لإضافة الأيقونة */}
          Download Reports
        </Button>
      </Box>

      <Row1 />
      <Row2 />
      <Row3 />
    {/* </Stack> */}
    </div>
  );
}
