
import React from 'react'
import { ResponsiveBar } from '@nivo/bar'
import {data} from "./data.jsx"
import { Box, useTheme } from '@mui/material';


export default function bar({isDashboard = false}) {
      const theme = useTheme();
    
  return (
    <div>
        <Box sx={{height:isDashboard?"300px":"75vh", width:isDashboard?"450px": '90vw'}} >
      <ResponsiveBar /* or Bar for fixed dimensions */
        data={data}
        indexBy="country"
        keys={["burger", "kebab", "donut", "hotdog"]} // 🟢 ضيفي الأعمدة اللي في data
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        axisBottom={{ legend: 'country', legendOffset: 32 }}
        // axisLeft={{ legend: 'food', legendOffset: -40 }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        colors={{ scheme: 'pink_yellowGreen' }}
        legends={[
            {
                dataFrom: 'keys',
                anchor: 'bottom-right',
                direction: 'column',
                translateX: 120,
                itemsSpacing: 3,
                itemWidth: 100,
                itemHeight: 16
            }
        ]}
        axisBottom={{ legend:isDashboard?null: 'country (indexBy)', legendOffset: 40 }}
        axisLeft={{ legend: isDashboard?null:'food', legendOffset: -55 }}
        // axisLeft={{ legend: 'Salary/Month', legendOffset: -55 }}
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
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
    />
    </Box>
    </div>
  )
}
