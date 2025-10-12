

import { Box, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid'
import { rows } from './data';
// import data from './data.jsx';
import { Typography } from '@mui/material';
import { AdminPanelSettingsOutlined, LockOpenOutlined, SecurityOutlined } from '@mui/icons-material';
import HeaderTitle from "../../components/HeaderTitle";





export default function Team() {
  const theme = useTheme()

 const columns=[
  { field: 'id', headerName: 'ID',align:"center",headerAlign:"center", flex:1},
  { field: 'name', headerName: 'name',align:"center",headerAlign:"center" ,flex:2},
  { field: 'email', headerName: 'email', type: 'string', align:"center", headerAlign:"center",flex:3 },
  { field: 'age', headerName: 'age', type: 'number',align:"center",headerAlign:"center",flex:1},
  { field: 'phone', headerName: 'phone',align:"center",headerAlign:"center",flex:2 },
{
  field: 'access',
  headerName: 'Access',
  align: "center",
  headerAlign: "center",
  width: 120,
  renderCell: ({ row: { access } }) => (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center", // توسيط أفقي
        alignItems: "center",     // توسيط عمودي
      }}
    >
      <Box
        sx={{
          backgroundColor: (theme) =>
             access=== "Admin" ?theme.palette.info.main:access==="Manager"?theme.palette.secondary.dark:theme.palette.error.main,
          borderRadius: "5px",
          minWidth:"80%",
          paddingRight: 1.5,   // padding X
          py: 0.5, // padding Y
          display:"flex",
          justifyContent:"space-evenly",
           width: "-webkit-fill-available"

        }}
      >
        {/* ممكن تستخدم قاعده if المختصره او هذه الطريقه التاليه */}
        {access==="Admin" && <AdminPanelSettingsOutlined sx={{color:"#fff"}}/>}
        {access==="Manager" && <SecurityOutlined sx={{color:"#fff"}}/>}
        {access==="User" && <LockOpenOutlined sx={{color:"#fff"}}/>}
        <Typography variant="body2" color="white" fontWeight="bold">
          {access}
        </Typography>
      </Box>
    </Box>
  )
}

  ]

  return (

    

  <Box sx={{height:"620px",width:"90vw",mx:"auto !important"}} >

    <HeaderTitle title={"Team"} />

  
        <DataGrid rows={rows} 
  // @ts-ignore
        columns={columns} 
        // pageSize={5}
         />
  
     </Box>


  )
}
