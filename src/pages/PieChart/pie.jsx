import React from 'react'
import { ResponsivePie } from '@nivo/pie'
import { Box, useTheme } from '@mui/material';
import { data } from "./data";



export default function pie({isDashboard = false}) {
  const theme = useTheme();
    
  return (
    <div>
      <Box sx={{height:isDashboard?"250px":"75vh", width:isDashboard?"320px":'90vw' }}>

      <ResponsivePie
        data={data}
        margin={isDashboard? {top:20,right:20,bottom:20,left:20}   : { top:40, right: 80, bottom: 80, left: 80} }
        innerRadius={isDashboard?0.7:0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        colors={{ scheme: 'pink_yellowGreen' }}
        borderWidth={1}
        enableArcLinkLabels={isDashboard?false:true}
        animate={true}                // ✅ خليها true بس بشكل صريح
        motionConfig="gentle"         // ✅ متوافقة مع النسخة دي
        
        borderColor={{ from: 'color', modifiers: [['darker', 0.3]] }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={theme.palette.text.primary}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        
        
        legends={isDashboard? [] : 
        [
          {
            anchor: 'bottom',
            direction: 'row',
            translateY: 56,
            itemWidth: 100,
            itemHeight: 18,
            symbolShape: 'circle'
          }
        ]}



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
    </div>
  )
}
