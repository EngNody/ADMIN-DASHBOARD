import { alpha, Badge, Box, IconButton, InputBase, MenuItem, Stack, styled, Toolbar, Typography, useTheme } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import MuiAppBar from '@mui/material/AppBar';
import SearchIcon from '@mui/icons-material/Search';
import React from 'react'
import { AccountCircle, DarkModeOutlined, LightModeOutlined, Notifications } from '@mui/icons-material';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';



const drawerWidth = 240;


const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      // @ts-ignore
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

  const menuId = 'primary-search-account-menu';
  

export default function TopBar({open,handleDrawerOpen,toggleColorMode}) {
  const [anchorEl, setAnchorEl] = React.useState(null);

    const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

const theme=useTheme()

  return (

    <AppBar position="fixed" 
// @ts-ignore
    open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                marginRight: 5,
              },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />

          </IconButton>

                   
                <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>


            <Box sx={{flexGrow:1}}/>
            <Stack 
            sx={{flexDirection:"row"}}
            >

{/* dark light */}
            {/* {theme.palette.mode === "light" ? 
             <IconButton
                 onClick={toggleColorMode}   // 🔹 هنا ربطنا الزرار بوظيفة التبديل
             sx={{color:"#ffffff9e","&:hover":{color: "#fff", cursor: "pointer"}}}
              size="large"
              aria-label="show 17 new notifications"
              color="inherit"
            >
              <LightModeOutlined/>
            </IconButton>    
               :
             <IconButton
                 onClick={toggleColorMode}   // 🔹 نفس الشيء للدارك مود
              size="large"
              aria-label="show 17 new notifications"
              color="inherit"
            >
              <DarkModeOutlined sx={{color:"#ffffff9e","&:hover":{color: "#fff", cursor: "pointer"}}}/>
            </IconButton>
            } */}


           <IconButton
             onClick={toggleColorMode}
             sx={{ color: theme.palette.text.secondary, "&:hover": { color: theme.palette.text.primary }, cursor: "pointer" }}
             size="large"
             aria-label="toggle dark/light mode"
             color="inherit"
             
           >
             {/* {theme.palette.mode === "light" ? <LightModeOutlined /> : <DarkModeOutlined />} */}
             {theme.palette.mode === "light" ?
              <LightModeOutlined  sx={{color:"#f8f404c3","&:hover":{color: "#f8f404ff", cursor: "pointer"}}} /> :
               <DarkModeOutlined />}
           </IconButton>


           {/* notifications */}

            <IconButton
              size="large"
              aria-label="show 17 new notifications"
              // color="inherit"
             sx={{color:"#ffffff9e","&:hover":{color: "#fff", cursor: "pointer"}}}

            >
              <Badge badgeContent={17} color="error">
                <Notifications />
              </Badge>
            </IconButton>

           {/* settings */}
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              // color="inherit"
             sx={{color:"#ffffff9e","&:hover":{color: "#fff", cursor: "pointer"}}}

            >
              <SettingsOutlinedIcon />
            </IconButton>

            
            {/* person */}
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              // color="inherit"
             sx={{color:"#ffffff9e","&:hover":{color: "#fff", cursor: "pointer"}}}

            >
              <Person2OutlinedIcon />
            </IconButton>
            </Stack>

                  </Toolbar>
      </AppBar>

         

   
  )
}
