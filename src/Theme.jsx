
import { createTheme } from "@mui/material/styles";


export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // palette values for light mode
        //   primary: {
        //     main: '#ffc107', // amber
        //   },
        //   divider: '#ffecb3', // amber[200]
        //   text: {
        //     primary: '#212121', // grey[900]
        //     secondary: '#424242', // grey[800]
        //   },
         
          // Light mode
          primary: {
            main: "#1976d2",
          },
          background: {
            default: "#f5f5f5",
            paper: "#fff",
          },
          text: {
            primary: "#000",
          },
        
        }
      : {
          // palette values for dark mode


           primary: {
            main: "#90caf9",
          },
          background: {
            default: "#121212",
            paper: "#1e1e1e",
          },
          text: {
            primary: "#fff",
          },
        //   primary: {
        //     main: '#f4511e', // deepOrange[700]
        //   },
        //   divider: '#ff7043', // deepOrange[700]
        //   background: {
        //     default: '#bf360c', // deepOrange[900]
        //     paper: '#bf360c', // deepOrange[900]
        //   },
        //   text: {
        //     primary: '#fff',
        //     secondary: '#9e9e9e', // grey[500]
        //   },
        }),
  },
});



export const getTheme = (mode) => createTheme(getDesignTokens(mode));

// export default getDesignTokens;
