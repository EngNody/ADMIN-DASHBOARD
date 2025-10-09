
import React from 'react'
import { ResponsivePie } from '@nivo/pie'
import { Box, useTheme } from '@mui/material';
import { data } from "./data";
import Pie from "./pie";

export default function PieChart() {
        const theme = useTheme();
  
  return (
    <div>
    <Pie/>
      </div>
  )
}
