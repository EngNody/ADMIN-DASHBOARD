
import React from 'react'
import { ResponsivePie } from '@nivo/pie'
import { Box, useTheme } from '@mui/material';
import { data } from "./data";
import Pie from "./pie";
import HeaderTitle from "../../components/HeaderTitle";


export default function PieChart() {
        const theme = useTheme();
  
  return (
    <div>

   <HeaderTitle title={"Bie Chart"} />

    <Pie/>
      </div>
  )
}
