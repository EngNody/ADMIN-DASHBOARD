import {
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import Line from "../Line/Line";
import { DownloadOutlined } from "@mui/icons-material";
import { Transactions } from "./data";

export default function Row2() {
  const theme = useTheme();
  return (
    <Stack
      sx={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "stretch",
        gap: 1.5,
        margin: "20px auto",
        flexWrap: "wrap",
      }}
    >
      <Paper
        sx={{
          height: "100%",
          width: "55%",
          overflow: "hidden", // 🔥 مهم جدًا
          display: "flex", // عشان يخلي الـ chart يتمدد          // maxWidth: "100% !important",
          p: 0,
          flexGrow: 1,
          flexWrap: "wrap",
         minWidth:"500px"
        }}
      >
        <Stack sx={{ flexWrap: "wrap", width: "100%",flexDirection:"row",justifyContent:"space-between",alignItems:"center" }}>
          <Box>
            <Typography
              color={theme.palette.secondary.main}
              mb={1}
              mt={2}
              ml={4}
              variant="h6"
            >
              Revenue Generated
            </Typography>
            <Typography variant="body2" ml={4}>
              $44,456,77
            </Typography>
          </Box>

           <Box>
          <IconButton><DownloadOutlined/></IconButton>
        </Box>
        </Stack>

       

        <Line isDashboard={true} />
      </Paper>

      <Box
        sx={{
          maxHeight: "360px",
          overflow:"auto",
          // margin: "auto",
          // textAlign: "center",
          flexGrow: 1,
          minWidth:"250px"
        }}
      >
        <Paper>
          <Typography
            color={theme.palette.secondary.main}
            fontWeight={"bold"}
            p={1.2}
            variant="h6"
          >
            Recent Transaction
          </Typography>
        </Paper>


{      Transactions.map((item) => {
        return(
   <Paper sx={{display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>

        <Box p={1.2}>
          <Typography variant="body1" fontWeight="600">{item.txId}</Typography>
          <Typography variant="body1" fontWeight="600">{item.user}</Typography>  
         </Box>

        <Typography variant="body2">{item.date}</Typography>

        <Typography
        borderRadius={1.4}
        p={1}
        bgcolor={theme.palette.error.main}
        color={theme.palette.getContrastText(theme.palette.error.main)}
        variant="body2"
        >{item.cost}</Typography>

       </Paper>
        )
      }
      )}


    

      </Box>
    </Stack>
  );
}
