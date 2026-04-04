import React from 'react'
import Map from './Map'
import { ResponsiveChoropleth } from '@nivo/geo'
import HeaderTitle from "../../components/HeaderTitle";



export default function Geography() {
  return (
    <div>

<HeaderTitle title={"Map"} />


      <Map/>
    </div>
  )
}
