import React from "react";
import Typography from "@mui/material/Typography";
import { Box, Button, useTheme } from "@mui/material";
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";


const NotFound = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  return (

  <Box
      sx={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        // background: "linear-gradient(135deg, #141e30, #243b55)",
        color: theme.palette.mode,
        overflow: "hidden",
      }}
    >
      {/* ✨ أيقونة متحركة */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <SentimentDissatisfiedIcon
          sx={{ fontSize: 100, color: "#e94560", mb: 2 }}
        />
      </motion.div>

      {/* ✨ العنوان */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Typography variant="h2" sx={{ fontWeight: "bold", mb: 1,color: theme.palette.mode }}>
          Oops! 404
        </Typography>
        <Typography variant="h6" sx={{ color: "#ccc", mb: 4, color: theme.palette.mode }}>
          الصفحة اللي بتدور عليها مش موجودة 💔
        </Typography>
      </motion.div>

      {/* ✨ الزر */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Button
          variant="contained"
          sx={{
            textTransform: "capitalize",
            px: 4,
            py: 1,
            borderRadius: "30px",
            backgroundColor: "#e94560",
            fontWeight: "bold",
            fontSize: "1rem",
            "&:hover": { backgroundColor: "#ff5c75" },
          }}
          onClick={() => navigate("/")}
        >
          العودة إلى الرئيسية
        </Button>
      </motion.div>

      {/* ✨ فقاعات متحركة بالخلفية */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: ["100vh", "-10vh"],
              opacity: [0.2, 0.8, 0],
              x: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              delay: i,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              bottom: 0,
              left: `${10 + i * 15}%`,
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.15)",
            }}
          ></motion.div>
        ))}
      </Box>
    </Box>









    // <Box sx={{marginTop:"50px"}}>
    //   <Typography align="center" color={theme.palette.error.main} variant="h5">
    //     Oops! Page not found
    //     <br />
    //     <br />
    //     Please try again later..
    //   </Typography>
    // </Box>
  );
};

export default NotFound;