import React from 'react'
import { Stack, Paper, Typography, useTheme, Box } from "@mui/material";
import { ResponsivePie } from '@nivo/pie';




export default function Card({icon,title,suptitle,increase,data,scheme}) {
   const theme=useTheme()
  return (
    // <div>    //هذا العنصر عمل فراغات حول ال paper
          <Paper
        sx={{
            flexGrow:1,
          minWidth: "233px",
        p: 1.5,
          display: "flex",
          justifyContent: "space-between",

        }}
      >
        <Stack gap={1}>
          {icon}
          <Typography variant="body2" sx={{ fontSize: "13px" }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ fontSize: "13px" }}>
            {suptitle}
          </Typography>
        </Stack>

        <Stack sx={{alignItems:"center"}}>
             <Box sx={{height:"80px", width: '80px'}}>
      <ResponsivePie
        data={data}
        margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
        innerRadius={0.6}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
colors={typeof scheme === "string" ? { scheme } : scheme}
        borderWidth={1}
        enableArcLinkLabels={false}
        enableArcLabels={false}
        animate={true}                // ✅ خليها true بس بشكل صريح
        motionConfig="gentle"         // ✅ متوافقة مع النسخة دي
        
        borderColor={{ from: 'color', modifiers: [['darker', 0.3]] }}
        // arcLinkLabelsSkipAngle={10}
        // arcLinkLabelsTextColor={theme.palette.text.primary}
        // arcLinkLabelsThickness={2}
        // arcLinkLabelsColor={{ from: 'color' }}
        // arcLabelsSkipAngle={10}
        // arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        
        // legends={[
        //   {
        //     anchor: 'bottom',
        //     direction: 'row',
        //     translateY: 56,
        //     itemWidth: 100,
        //     itemHeight: 18,
        //     symbolShape: 'circle'
        //   }
        // ]}
       theme={{
    // "background": "#ffffff",
    "text": {
        "fontSize": 11,
        "fill": theme.palette.text.primary,
        "outlineWidth": 0,
        "outlineColor": "#ffffff"
    },
    // الخط الطولي الكبير والخط العرضي
    "axis": {
        "domain": {
            "line": {
                "stroke": "#7777773b",
                "strokeWidth": 1
            }
        },
        // العنوانين
        "legend": {
            "text": {
                "fontSize": 12,
                "fill": theme.palette.info.main,
                "outlineWidth": 0,
                "outlineColor": "#ffffff"
            }
        },
        // سنون العناصر
        "ticks": {
            "line": {
                "stroke": "#777777",
                "strokeWidth": 1
            },
            // لون اسماء العناصر
            "text": {
                "fontSize": 11,
                "fill": theme.palette.text.primary,
                // "outlineWidth": 0,
                // "outlineColor": "#ffffff"
            }
        }
    },
    "grid": {
        "line": {
            "stroke": "#dddddd45",
            "strokeWidth": 1
        }
    },
    "legends": {
        "title": {
            "text": {
                "fontSize": 11,
                "fill": theme.palette.text.primary,
                "outlineWidth": 0,
                "outlineColor": "#ffffff"
            }
        },
        "text": {
            "fontSize": 11,
            "fill": theme.palette.text.primary,
            "outlineWidth": 0,
            "outlineColor": "#ffffff"
        },
        "ticks": {
            "line": {},
            "text": {
                "fontSize": 10,
                "fill": theme.palette.text.primary,
                "outlineWidth": 0,
                "outlineColor": "#ffffff"
            }
        }
    },
    "annotations": {
        "text": {
            "fontSize": 13,
            "fill": theme.palette.text.primary,
            "outlineWidth": 2,
            "outlineColor": "#ffffff",
            "outlineOpacity": 1
        },
        "link": {
            "stroke": "#000000",
            "strokeWidth": 1,
            "outlineWidth": 2,
            "outlineColor": "#ffffff",
            "outlineOpacity": 1
        },
        "outline": {
            "stroke": "#000000",
            "strokeWidth": 2,
            "outlineWidth": 2,
            "outlineColor": "#ffffff",
            "outlineOpacity": 1
        },
        "symbol": {
            "fill": "#000000",
            "outlineWidth": 2,
            "outlineColor": "#ffffff",
            "outlineOpacity": 1
        }
    },
    "tooltip": {
        // "wrapper": {},
        "container": {
            "background":theme.palette.primary.contrastText,
            "color": theme.palette.text.primary,
            "fontSize": 12
        },
        "basic": {},
        "chip": {},
        "table": {},
        "tableCell": {},
        "tableCellValue": {}
    }

// Search properties...
}}
        // motionConfig="gentle" // ✨ حركة ناعمة
      />
      </Box>
          <Typography variant="body2" sx={{ fontSize: "13px",marginTop:"10px" }}>
            {increase}
          </Typography>
        </Stack>
      </Paper>

    // </div>
  )
}
