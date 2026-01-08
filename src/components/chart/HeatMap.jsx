import React from 'react'
import { ResponsiveHeatMap, Legend  } from '@nivo/heatmap';
import { heat_map_data } from './../../../src/data/dataDummy/heatMap_dummy'
import { scaleLinear } from 'd3-scale';
import { interpolateRgb } from 'd3-interpolate';

export const HeatMap = () => {
    const handleAction = (event) => {
        console.log(event)
    }
    const columnColorRanges = {
        
        Train: {
          min: -90000,
          max: 80000,
          colorStart: '#FF0000', // Color para valores en el rango de 0 a 50
          colorEnd: '#00FF00'
        },
        Subway: {
          min: -70,
          max: 80,
          colorStart: '#0000FF', // Color para valores en el rango de 50 a 100
          colorEnd: '#FF0000'
        },
        // ... Agrega más rangos y colores para otras columnas si es necesario
    };

    const getFillColor = (value) => {
        console.log(value)
        console.log(value.data.x)
        const columnColorRange = columnColorRanges[value.data.x];
        if(!columnColorRange) return "purple"
        console.log("columnColorRange")
        console.log(columnColorRange)
        const scale = scaleLinear()
        .domain([columnColorRange.min, columnColorRange.max])
        .range([0, 1]);
        console.log("scale")
        console.log(scale)
        const colorInterpolator = interpolateRgb(columnColorRange.colorStart, columnColorRange.colorEnd);
 
        const color = colorInterpolator(scale(value.value));
        console.log("color")
        console.log(color)
        return color;
    };
    // const colorScaleArray = Array.from({ length: 20 }, (_, index) =>
    //     getFillColor(index)
    // );
  return (
    <>
    <h1>title</h1>
    <div style={{height: "500px", width: "100%"}}>
    {/* <div>
        {colorScaleArray.map((color, index) => (
          <div
            key={index}
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: color,
              marginBottom: '5px',
            }}
          />
        ))}
      </div> */}
    
    <ResponsiveHeatMap
        data={heat_map_data}
        onClick={ handleAction }
        margin={{ top: 60, right: 90, bottom: 60, left: 90 }}
        valueFormat=">-.2s"
        axisTop={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: -90,
            legend: '',
            legendOffset: 46
        }}
        axisRight={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: 'country',
            legendPosition: 'middle',
            legendOffset: 70
        }}
        axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: 'country',
            legendPosition: 'middle',
            legendOffset: -72
        }}
        colors={getFillColor}
        // colors={{
        //     type: 'diverging',
        //     scheme: 'red_yellow_blue',
        //     divergeAt: 0.5,
        //     minValue: -100000,
        //     maxValue: 100000
        // }}
        emptyColor="#555555"
        legends={[
            {
              anchor: 'bottom',
              direction: 'column',
              justify: false,
              translateX: 0,
              translateY: 50,
              itemsSpacing: 2,
              itemWidth: 80,
              itemHeight: 12,
              itemDirection: 'left-to-right',
              itemTextColor: '#000',
              symbolShape: 'square',
              symbolSize: 12,
              effects: [
                {
                  on: 'hover',
                  style: {
                    itemOpacity: 1,
                  },
                },
              ],
            },
          ]}
    />
    

    </div>
    </>
  )
}

