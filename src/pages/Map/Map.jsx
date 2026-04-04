import React from 'react'
import { ResponsiveChoropleth } from '@nivo/geo'
import { Box, useTheme } from '@mui/material'
import  geo  from "./world_countries";
import { data } from "./data"


export default function Map({isDashboard =false}) {
    const theme=useTheme()
  
  return (
<div 
// style={{height:isDashboard?"300px":"580px", width: isDashboard?"370px":'95vw',margin:"-20px", margin: 0, padding: 0}}
style={{maxHeight:isDashboard?"300px":"580px", minWidth: isDashboard?"370px":'95vw',margin:"-20px", margin: 0, padding: 0}}
>
      <Box   
      sx={{height:"1200px", width: '100%', alignItems: "center",
    "& canvas, & svg": {
      margin: 0,
      padding: 0,
      display: "block",
    //   border: '2px solid red'
    }}}>
          <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
          data={data}
          features={geo.features}
          margin={{ top:isDashboard?-340: -180, right: 0, bottom: 0, left: 0 }}
          colors="RdYlBu"
          domain={[0, 1000000]}
          unknownColor="#666666"
          label="properties.name"
          valueFormat=".2s"
          // enableGraticule={true}
          // graticuleLineColor="#dddddd"
            projectionScale={isDashboard?70:120} // 🔥 عدّلي الرقم ده لتكبير/تصغير الخريطة
        projectionTranslation={[0.45, 0.43]} // 🔥 يعدّل تمركز الخريطة داخل المساحة
        projectionRotation={[0, 0, 0]} // ممكن تستخدميه لتدويرها لو حبيتي
          borderWidth={0.5}
          borderColor="#152538"
          legends={
            isDashboard?  [] :
            [
              {
                  anchor: 'bottom-left',
                  direction: 'column',
                  justify: true,
                  translateX: 20,
                  translateY: -750,
                  itemsSpacing: 0,
                  itemWidth: 94,
                  itemHeight: 18,
                  itemDirection: 'left-to-right',
                  // itemTextColor: '#444444',
                  itemOpacity: 0.85,
                  symbolSize: 18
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
            "stroke": "#dddddd24",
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
        "wrapper": {},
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
