
import React from 'react'
import { ResponsiveBar } from '@nivo/bar'
import {data} from "./data.jsx"
import { Box, useTheme } from '@mui/material';
import  Bar from './bar.jsx';
import HeaderTitle from "../../components/HeaderTitle";



export default function BarChart() {
  const theme = useTheme();
  return (
<div>
  <HeaderTitle title={"Bar Chart"} />
  
    <Bar />
</div>
  )
}
