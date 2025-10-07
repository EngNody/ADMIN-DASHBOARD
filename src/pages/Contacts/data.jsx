
export const rows = [
  {
    id: 1,
    name:"aaaaaaaaaaa",
    email: "harlySimpson@gmail.com",
    age: 1,
    phone:"(222)444-5555",
    access:"Admin"
  }, {
    id: 2,
    name: "bbbbbbb",
    email: "harlySimpson@gmail.com",
    age: 2,
    phone:"(222)444-5555",
    access:"Admin"
  }, {
    id: 3,
    name: "cccccccccccccc ",
    email: "harlySimpson@gmail.com",
    age: 3,
    phone:"(222)444-5555",
    access:"Admin"
  }, {
    id: 4,
    name: " dddddddddddd",
    email: "harlySimpson@gmail.com",
    age: 4,
    phone:"(222)444-5555",
    access:"Manager"
  }, {
    id: 5,
    name: "eeeeeeeeeee ",
    email: "harlySimpson@gmail.com",
    age: 5,
    phone:"(222)444-5555",
    access:"Manager"
  }, {
    id: 6,
    name: "fffffffffff ",
    email: "harlySimpson@gmail.com",
    age: 6,
    phone:"(222)444-5555",
    access:"Manager"
  }, {
    id: 7,
    name: "ggggggggggggg ",
    email: "harlySimpson@gmail.com",
    age: 7,
    phone:"(222)444-5555",
    access:"User"
  }, {
    id: 8,
    name: "hhhhhhhhhhhhhhhhhh ",
    email: "harlySimpson@gmail.com",
    age: 8,
    phone:"(222)444-5555",
    access:"User"
  }, {
    id: 9,
    name: "iiiiiiiiiiiiiiiiiiiiiiiii",
    email: "harlySimpson@gmail.com",
    age: 9,
    phone:"(222)444-5555",
    access:"User"
  }
//   , {
//     id: 10,
//     name: "harly simpson",
//     email: "harlySimpson@gmail.com",
//     age: 32,
//     phone:"(222)444-5555",
//     access:"User"
//   }

];


export const columns=[
  { field: 'id', headerName: 'ID',align:"center",headerAlign:"center", flex:1},
  { field: 'name', headerName: 'name',align:"center",headerAlign:"center" ,flex:2},
  { field: 'email', headerName: 'email', type: 'string', align:"center", headerAlign:"center",flex:3 },
  { field: 'age', headerName: 'age', type: 'number',align:"center",headerAlign:"center",flex:1},
  { field: 'phone', headerName: 'phone',align:"center",headerAlign:"center",flex:2 },
// {
//   field: 'access',
//   headerName: 'Access',
//   align: "center",
//   headerAlign: "center",
//   width: 120,
//   renderCell: ({ row: { access } }) => (
//     <Box
//       sx={{
//         width: "100%",
//         height: "100%",
//         display: "flex",
//         justifyContent: "center", // توسيط أفقي
//         alignItems: "center",     // توسيط عمودي
//       }}
//     >
//       <Box
//         sx={{
//           backgroundColor: (theme) =>
//              access=== "Admin" ?theme.palette.info.main:access==="Manager"?theme.palette.secondary.dark:theme.palette.error.main,
//           borderRadius: "5px",
//           minWidth:"80%",
//           paddingRight: 1.5,   // padding X
//           py: 0.5, // padding Y
//           display:"flex",
//           justifyContent:"space-evenly",
//            width: "-webkit-fill-available"

//         }}
//       >
//         {/* ممكن تستخدم قاعده if المختصره او هذه الطريقه التاليه */}
//         {access==="Admin" && <AdminPanelSettingsOutlined sx={{color:"#fff"}}/>}
//         {access==="Manager" && <SecurityOutlined sx={{color:"#fff"}}/>}
//         {access==="User" && <LockOpenOutlined sx={{color:"#fff"}}/>}
//         <Typography variant="body2" color="white" fontWeight="bold">
//           {access}
//         </Typography>
//       </Box>
//     </Box>
//   )
// }

  ]





