import { Stack, Paper, Typography } from "@mui/material";
import React from "react";
import Card from "./Card";
import { Email, PersonAdd, PointOfSale, Traffic } from "@mui/icons-material";
import { data1, data2, data3, data4 } from "./data";

export default function Row1() {
  return (
    <Stack
      direction="row"
      justifyContent={{ sm: "center", sx: "space-between" }}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        // border: "2px solid red",
        margin:"30px auto",
        // width: "100%", // ✅ مهم جداً
        maxWidth: { xs: "90%", sm: "80%", md: "90%", lg: "90%", xl: "99%" }, // ✅ يضمن ما يحصلش overflow
        userSelect:"none"
      }}
    >
      <Card
        icon={<Email />}
        title={"12,361"}
        suptitle={"Emails Sent"}
        data={data1}
        increase={"+14%"}
        scheme={"pink_yellowGreen"}
        // scheme={"Nivo"}   هذا السطر عمل مشكله كبري لا تتكرره !!!!!!
      />

      <Card
        icon={<PointOfSale />}
        title={"431,225"}
        suptitle={"Sales obtained"}
        data={data2}
        increase={"+21%"}
        scheme={"purple_blue"}
      />

      <Card
        icon={<PersonAdd />}
        title={"32,441"}
        suptitle={"New Clients"}
        data={data3}
        increase={"+5%"}
        scheme={"orange_red"}
      />

      <Card
        icon={<Traffic />}
        title={"1,325,134"}
        suptitle={"Trrafic Received"}
        data={data4}
        increase={"+43%"}
        scheme={"red_blue"}
      />
    </Stack>
  );
}
