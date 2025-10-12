

// AI codes without rebeat lists

import {
  Avatar,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import MuiDrawer from "@mui/material/Drawer";
import {
  BarChartOutlined,
  CalendarTodayOutlined,
  ContactsOutlined,
  GroupOutlined,
  HelpOutlined,
  HomeOutlined,
  MapOutlined,
  PersonOutlined,
  PieChartOutlineOutlined,
  ReceiptOutlined,
  TimelineOutlined,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { grey } from "@mui/material/colors";

const drawerWidth = 240;

// ✅ الأنماط عند الفتح والإغلاق
const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

// ✅ Drawer Styled Component بشكل صحيح بدون "variants"
const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  // @ts-ignore
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open
      ? {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        }
      : {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        }),
  })
);


// Header داخلي
const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

// القوائم
const menuGroups = [
  [
    { text: "Dashboard", icon: <HomeOutlined />, path: "/" },
    { text: "Manage Team", icon: <GroupOutlined />, path: "/Team" },
    { text: "Contacts Information", icon: <ContactsOutlined />, path: "/Contacts" },
    { text: "Invoices Balances", icon: <ReceiptOutlined />, path: "/Invoices" },
  ],
  [
    { text: "Profile Form", icon: <PersonOutlined />, path: "/Person" },
    { text: "Calendar", icon: <CalendarTodayOutlined />, path: "/Calendar" },
    { text: "FAQ Page", icon: <HelpOutlined />, path: "/Help" },
  ],
  [
    { text: "Bar Chart", icon: <BarChartOutlined />, path: "/BarChart" },
    { text: "Pie Chart", icon: <PieChartOutlineOutlined />, path: "/PieChart" },
    { text: "Line Chart", icon: <TimelineOutlined />, path: "/LineChart" },
    { text: "Geography Chart", icon: <MapOutlined />, path: "/Geography" },
  ],
];

export default function SideBar({ handleDrawerClose, open }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer variant="permanent" open={open} sx={{overflow:"hidden"}}>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === "rtl" ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
      </DrawerHeader>

      <Divider />

      {/* الصورة والاسم */}
      <Avatar
        sx={{
          margin: "auto",
          my: 1,
          width: open ? "80px" : "40px",
          height: open ? "80px" : "40px",
          transition: "0.25s",
        }}
        alt="Profile"
        src="/profile img.jpg"
      />

      <Typography
        sx={{
          margin: "auto",
          fontSize: open ? "20px" : 0,
          transition: "0.25s",
          userSelect: "none",
        }}
      >
        Hend
      </Typography>

      <Typography
        sx={{
          margin: "auto",
          fontSize: open ? "15px" : 0,
          transition: "0.25s",
          color: theme.palette.info.main,
          mb: 1,
          userSelect: "none",
        }}
      >
        Front End Developer
      </Typography>

      <Divider />

      {/* رسم القوائم */}
      {menuGroups.map((group, index) => (
        <React.Fragment key={index}>

          <List>
            {group.map((item) => (
              <ListItem key={item.path} disablePadding sx={{ display: "block" }}>
              
              {/* <Tooltip title={open=== false ?item.text:null} placement="left"> */}
              <Tooltip title={open ?null:item.text} placement="left">
               
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    minHeight: 48,
                    px: 2.5,
                    backgroundColor:
                      location.pathname === item.path
                        ? theme.palette.mode === "dark"
                          ? grey[800]
                          : grey[300]
                        : "transparent",
                    justifyContent: open ? "initial" : "center",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : "auto",
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>

                  <ListItemText
                    primary={item.text}
                    sx={{
                      opacity: open ? 1 : 0,
                      transition: "opacity 0.25s",
                    }}
                  />
                </ListItemButton>

              </Tooltip>

              </ListItem>
            ))}
          </List>
          {index < menuGroups.length - 1 && <Divider />}
        </React.Fragment>
      ))}
    </Drawer>
  );
}














// Ali codes with rebeat lists


// import { Avatar, Divider, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, styled, Typography, useTheme } from '@mui/material'
// import React from 'react'
// import InboxIcon from '@mui/icons-material/MoveToInbox';
// import MailIcon from '@mui/icons-material/Mail';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import MuiDrawer from '@mui/material/Drawer';
// import { BarChartOutlined, CalendarTodayOutlined, ContactsOutlined, GroupOutlined, HelpOutlined, HomeOutlined, MapOutlined, PersonOutlined, PieChartOutlineOutlined, ReceiptOutlined, TimelineOutlined } from '@mui/icons-material';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { grey } from '@mui/material/colors';


// const drawerWidth = 240;

// const openedMixin = (theme) => ({
//   width: drawerWidth,
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen,
//   }),
//   overflowX: 'hidden',
// });

// const closedMixin = (theme) => ({
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   overflowX: 'hidden',
//   width: `calc(${theme.spacing(7)} + 1px)`,
//   [theme.breakpoints.up('sm')]: {
//     width: `calc(${theme.spacing(8)} + 1px)`,
//   },
// });



// const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
//   ({ theme }) => ({
//     width: drawerWidth,
//     flexShrink: 0,
//     whiteSpace: 'nowrap',
//     boxSizing: 'border-box',
//     variants: [
//       {
//         props: ({ open }) => open,
//         style: {
//           ...openedMixin(theme),
//           '& .MuiDrawer-paper': openedMixin(theme),
//         },
//       },
//       {
//         props: ({ open }) => !open,
//         style: {
//           ...closedMixin(theme),
//           '& .MuiDrawer-paper': closedMixin(theme),
//         },
//       },
//     ],
//   }),
// );


// const DrawerHeader = styled('div')(({ theme }) => ({
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'flex-end',
//   padding: theme.spacing(0, 1),
//   // necessary for content to be below app bar
//   ...theme.mixins.toolbar,
// }));

// const Array1=[
//   {"text":"Dashboard","icon": <HomeOutlined/> ,"path":"/"},
//   {"text":"Manage Team","icon": <GroupOutlined/> ,"path":"/Team"},
//   {"text":"Contacts Information","icon": <ContactsOutlined/> ,"path":"/Contacts"},
//   {"text":"Invoices Balances","icon": <ReceiptOutlined/> ,"path":"/Invoices"},
// ]

// const Array2=[
//   {"text":"Profile Form","icon": <PersonOutlined/> ,"path":"/Person"},
//   {"text":"Calender","icon": <CalendarTodayOutlined/> ,"path":"/Calendar"},
//   {"text":"FAQ page","icon": <HelpOutlined/> ,"path":"/Help"},
//   // {"text":"Invoices Balances","icon": <ReceiptOutlined/> ,"path":"/Invoices"},
// ]

// const Array3=[
//   {"text":"Bar Chart","icon": <BarChartOutlined/> ,"path":"/BarChart"},
//   {"text":"Pie Chart","icon": <PieChartOutlineOutlined/> ,"path":"/PieChart"},
//   {"text":"Line Chart","icon": <TimelineOutlined/> ,"path":"/Line"},
//   {"text":"Geography Chart","icon": <MapOutlined/> ,"path":"/Map"},
// ]

// export default function SideBar({handleDrawerClose,open}) {
  
//     const navigate = useNavigate();
//     const theme = useTheme();
//       let location = useLocation()


//   return (
//      <Drawer variant="permanent" open={open} >

//         <DrawerHeader>
//           <IconButton onClick={handleDrawerClose}>
//             {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
//           </IconButton>
//         </DrawerHeader>

//         <Divider />

// <Avatar
// sx={{margin:"auto",my:1,width:open?"80px":"40px",height:open?"80px":"40px",transition:"0.25s"}}
// alt="Remy Sharp" src="/profile img.jpg" />

// <Typography sx={{margin:"auto",fontSize:open?"20px":0,transition:"0.25s",userSelect:"none"}}>Hend</Typography>

// <Typography sx={{margin:"auto",fontSize:open?"15px":0,transition:"0.25s",color : theme.palette.info.main,mb:1,userSelect:"none" }}>Front End Developer</Typography>


//         <Divider />

// =============1==========================

//         <List>
//           {Array1.map((item) => (
//             <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>

//                   <Tooltip title={open ?null:item.text} placement="left">

//             <ListItemButton

//             onClick={() => {navigate(item.path)}}

//                 sx={[
//                   {  
//                     // padding:"5px",
//                     minHeight: 48,
//                     px: 2.5,
//                     backgroundColor: location.pathname === (item.path) ?theme.palette.mode==="dark"?grey[800]:grey[300]:null,
//                   },
//                   open
//                     ? {
//                         justifyContent: 'initial',
//                       }
//                     : {
//                         justifyContent: 'center',
//                       },
//                 ]}
//               >
//                 <ListItemIcon
//                   sx={[
//                     {
//                       minWidth: 0,
//                       justifyContent: 'center',
//                     },
//                     open
//                       ? {
//                           mr: 3,
//                         }
//                       : {
//                           mr: 'auto',
//                         },
//                   ]}
//                 >
//                   {/* {index % 2 === 0 ? <InboxIcon /> : <MailIcon />} */}
//                 {item.icon}
//                 </ListItemIcon>
//                 <ListItemText
//                   primary={item.text}
//                   sx={[
//                     open
//                       ? {
//                           opacity: 1,
//                         }
//                       : {
//                           opacity: 0,
//                         },
//                   ]}
//                 />
//               </ListItemButton>

              // </Tooltip>

//             </ListItem>
//           ))}
//         </List>

// =============1==========================


//         <Divider />

// =============2==========================

//         <List>
//           {Array2.map((item) => (
//             <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>

//     <Tooltip title={open ?null:item.text} placement="left">

//                <ListItemButton
//                  onClick={() => navigate(item.path)}
//                 sx={[
//                   {
//                     minHeight: 48,
//                     px: 2.5,
//                     backgroundColor: location.pathname === (item.path) ?theme.palette.mode==="dark"?grey[800]:grey[300]:null,
//                   },
//                   open
//                     ? {
//                         justifyContent: 'initial',
//                       }
//                     : {
//                         justifyContent: 'center',
//                       },
//                 ]}
//               >
//                 <ListItemIcon
//                   sx={[
//                     {
//                       minWidth: 0,
//                       justifyContent: 'center',
//                     },
//                     open
//                       ? {
//                           mr: 3,
//                         }
//                       : {
//                           mr: 'auto',
//                         },
//                   ]}
//                 >
//                   {/* {index % 2 === 0 ? <InboxIcon /> : <MailIcon />} */}
//                  {item.icon}

//                 </ListItemIcon>
//                 <ListItemText
//                   primary={item.text}
//                   sx={[
//                     open
//                       ? {
//                           opacity: 1,
//                         }
//                       : {
//                           opacity: 0,
//                         },
//                   ]}
//                 />
//               </ListItemButton>

//                          </Tooltip>

//             </ListItem>
//           ))}
//         </List>

// =============2==========================

//         <Divider />

// =============3==========================

//         <List>
//           {Array3.map((item) => (
//             <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>

//               <Tooltip title={open ?null:item.text} placement="left">

//               <ListItemButton
//                onClick={() => navigate(item.path)}
//                 sx={[
//                   {
//                     minHeight: 48,
//                     px: 2.5,
//                     backgroundColor: location.pathname === (item.path) ?theme.palette.mode==="dark"?grey[800]:grey[300]:null,
//                   },
//                   open
//                     ? {
//                         justifyContent: 'initial',
//                       }
//                     : {
//                         justifyContent: 'center',
//                       },
//                 ]}
//               >
//                 <ListItemIcon
//                   sx={[
//                     {
//                       minWidth: 0,
//                       justifyContent: 'center',
//                     },
//                     open
//                       ? {
//                           mr: 3,
//                         }
//                       : {
//                           mr: 'auto',
//                         },
//                   ]}
//                 >
//                   {/* {index % 2 === 0 ? <InboxIcon /> : <MailIcon />} */}
//                  {item.icon}

//                 </ListItemIcon>
//                 <ListItemText
//                   primary={item.text}
//                   sx={[
//                     open
//                       ? {
//                           opacity: 1,
//                         }
//                       : {
//                           opacity: 0,
//                         },
//                   ]}
//                 />
//               </ListItemButton>

//               </Tooltip>

//             </ListItem>
//           ))}
//         </List>
// =============3==========================


//       </Drawer>



//   )
// }
