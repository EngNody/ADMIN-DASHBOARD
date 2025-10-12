import React from 'react'
import Line from './Line'
import { useTheme } from '@mui/material'
import {data} from './data'
import  Box from '@mui/material/Box';
import HeaderTitle from "../../components/HeaderTitle";


export default function LineChart() {
      const theme= useTheme()

  return (

    // <div >
<Box >

        <HeaderTitle title={"Line Chart"} />


          <Line/>
    
</Box>   
//  </div>
  )
}
