

import * as React from 'react';
import { createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import SideBar from './components/SideBar';
import TopBar from './components/TopBar';
import { useState, useMemo } from 'react';
import { createContext } from 'react';
import { getTheme } from './Theme';
import { Outlet } from 'react-router-dom';
import "./index.css";


const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const ColorModeContext = createContext({ toggleColorMode: () => {} });



export default function MiniDrawer() {

  const [open, setOpen] = useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };

  


    // 🟢 نجيب القيمة من localStorage أول ما يفتح التطبيق
  const storedMode = localStorage.getItem("mode") || "light";

  const [mode, setMode] = useState(storedMode);

  const theme = useMemo(() => getTheme(mode), [mode]);

  //   setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));


    const toggleColorMode = () => {

  setMode((prevMode) => {
      const newMode = prevMode === "light" ? "dark" : "light";
      localStorage.setItem("mode", newMode); // 🟢 نخزن القيمة
      return newMode;
    });
  };





  return (

        <ThemeProvider theme={theme}  >

    <Box sx={{ display: 'flex',    justifyContent: "center",overflow:"hidden" }}>
      <CssBaseline />

      <TopBar open={open} handleDrawerOpen={handleDrawerOpen} toggleColorMode={toggleColorMode}/>

      <SideBar  open={open} handleDrawerClose={handleDrawerClose} />

{/* for examble */}
  <div 
  // style={{ padding: 15 }}
  >
<DrawerHeader/>
<Outlet/>

        {/* <h1>🌗 {mode.toUpperCase()} Mode</h1>
        <p>جربي تضغطي على الأيقونة للتبديل بين Light/Dark</p> */}
      </div>

      {/* <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader  />
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum 
        </Typography>
        <Typography sx={{ marginBottom: 2 }}>
        
        </Typography>
      </Box> */}

    </Box>

       </ThemeProvider>
  );
}






// import { useState } from 'react'
// import { Link, Outlet } from 'react-router-dom'




// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//       <h1>Welcome</h1>
//       <nav>
//         <Link to="/">Home</Link> |{" "}
//         <Link to="/dashboard">Dashboard</Link>
//       </nav>

//       {/* مكان عرض الصفحات الداخلية */}
//       <Outlet />
//     </div>
//     </>
//   )
// }

// export default App
