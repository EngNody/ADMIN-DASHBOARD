import { Box } from '@mui/material'
import { DataGrid, GridToolbar } from '@mui/x-data-grid'
import React from 'react'
import { columns, rows } from './data'
import HeaderTitle from "../../components/HeaderTitle";



export default function Invoices() {
  return (
      <Box sx={{height:"620px",width:"90vw",mx:"auto !important"}} >

<HeaderTitle title={"Invoices"} />


      <DataGrid  rows={rows} 
    
  // بامكانك مسح معادله البيانات الجاهزه القادمه dataالجوده بين سطرين 
      // -----------------------------------------------------------
        // {...data}
        // loading={loading}
      // -----------------------------------------------------------
        // @ts-ignore
        columns={columns} 
      // -----------------------------------------------------------
        slots={{ toolbar: GridToolbar }}

      checkboxSelection //===============> الكود الوحيد المختلف عن صفحه ال contacts

      />
      
        </Box>
  )
}
