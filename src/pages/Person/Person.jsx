import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button, IconButton, Snackbar, Stack, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "./../../../node_modules/@mui/material/esm/Alert/Alert";
import HeaderTitle from "../../components/HeaderTitle";


const regEmail =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const regPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;

const phoneRegex =
  /^(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$/;

const currencies = [
  {
    value: "Admin",
    label: "Admin",
  },
  {
    value: "Manage",
    label: "Manage",
  },
  {
    value: "User",
    label: "User",
  },
];

export default function Person() {
  const theme = useTheme();

  const [state, setState] = React.useState({
    open: false,
    vertical: "top",
    horizontal: "center",
  });
  const { vertical, horizontal } = state;

  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    console.log("data");
    setOpen(true); // ✅ هيظهر Snackbar بس لما الفورم يكون صحيح
  };

  return (
    <Box sx={{ width: "90vw", height: "100%" }}>

      <HeaderTitle title={"Profile"} />

      <Box
        onSubmit={handleSubmit(onSubmit)}
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          my: 5,
          mx: "auto",
          width: "70%",
        }}
        noValidate
        // autoComplete="off"
        gap={3}
      >
        <Stack
          sx={{ display: "flex", flexDirection: "row", gap: 2, width: "100%" }}
        >
          <TextField
            error={Boolean(errors.firstName)}
            helperText={errors.firstName ? "this field is required." : null}
            {...register("firstName", { required: true, maxLength: 20 })}
            sx={{ flex: 1 }}
            label="First Name"
            variant="filled"
          />
          <TextField
            sx={{ flex: 1 }}
            label="Last Name"
            variant="filled"
            error={Boolean(errors.lastName)}
            helperText={errors.lastName ? "this field is required." : null}
            {...register("lastName", { required: true, maxLength: 20 })}
          />
        </Stack>
        <TextField
          label="Email"
          variant="filled"
          error={Boolean(errors.Email)}
          helperText={errors.Email ? "Please provide a valid address." : null}
          {...register("Email", { required: true, pattern: regEmail })}
        />
        <TextField
          label="Contact Number"
          variant="filled"
          error={Boolean(errors.Number)}
          helperText={
            errors.Number ? "Please provide a valid phone number." : null
          }
          {...register("Number", { required: true, pattern: phoneRegex })}
        />
        <TextField label="Address 1" variant="filled" />
        <TextField label="Address 2" variant="filled" />
        <TextField
          id="standard-select-currency-native"
          select
          label="Role"
          defaultValue="User"
          variant="filled"
          slotProps={{
            select: {
              native: true,
            },
          }}
          // helperText="Please select your currency"
          // variant="standard"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
        <Box sx={{ display: "flex", justifyContent: "end" }}>
          <Button
            // onClick={handleClick}
            sx={{
              backgroundColor: theme.palette.info.main,
              color: "#000",
            }}
            variant="contained"
            style={{ textTransform: "capitalize" }}
            type="submit"
          >
            {" "}
            Create New User{" "}
          </Button>

          <Snackbar
            sx={{ userSelect: "none" }}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            open={open}
            onClose={handleClose}
            // message="I love snacks"; كتبنا الجمله داخل عنصر الاليرت بدلا عنه
            autoHideDuration={4000}
            key={vertical + horizontal}
          >
            <Alert
              onClose={handleClose}
              severity={theme.palette.mode === "dark" ? "info" : "success"}
              variant="filled"
            >
              User created successfully!
            </Alert>
          </Snackbar>
        </Box>
      </Box>
    </Box>
  );
}
