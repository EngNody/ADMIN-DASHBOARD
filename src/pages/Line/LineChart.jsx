import React from 'react'
import Line from './Line'
import { useTheme } from '@mui/material'
import {data} from './data'
import  Box from '@mui/material/Box';


export default function LineChart() {
      const theme= useTheme()

  return (

    <div >
<Box>

          <Line/>
    
</Box>   
 </div>
  )
}
