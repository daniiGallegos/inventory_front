import React from 'react'
import Plot from 'react-plotly.js';

export const BiAxial2 = () => {
    const data = [
        { x: 'A', y1: 10, y2: 25, target1: 10, target2: 5 },
        { x: 'B', y1: 15, y2: 20, target1: 10, target2: 5 },
        { x: 'C', y1: 7, y2: 30, target1: 10, target2: 5 },
        { x: 'D', y1: 12, y2: 18, target1: 10, target2: 5 },
      ];

    const xValues = data.map((item) => item.x);
    const y1Values = data.map((item) => item.y1);
    const y2Values = data.map((item) => item.y2);
    const target1Values = data.map((item) => item.target1);
    const target2Values = data.map((item) => item.target2);
    
    const trace1 = {
      x: xValues,
      y: y1Values,
     // name: 'Axis 1',//Leyenda
      type: 'bar',
      yaxis: 'y1',
      offsetgroup: '1', // Agrupa las barras del eje y1
      marker: {
        color: 'red', // Color de las barras del eje y1
        opacity: 0.5
      },
      width: 0.3
    };
  
    const trace2 = {
      x: xValues,
      y: y2Values,
     // name: 'Axis 2',
      type: 'bar',
      yaxis: 'y2',
      offsetgroup: '2', // Agrupa las barras del eje y2
      marker: {
        color: 'blue', // Color de las barras del eje y1
        opacity: 0.5
      },
      width: 0.3,

    };
    const trendline1 = {
        x: xValues,
        y: target1Values,
       // name: 'Trendline 1',
        //type: 'scatter',
        mode: 'lines',
        line: { dash: 'dash' },
        yaxis: 'y1',
      };
    
      const trendline2 = {
        x: xValues,
        y: target2Values,
       // name: 'Trendline 2',
        mode: 'lines',
        //type: 'scatter',
        line: { dash: 'dash' },
        yaxis: 'y2',
      };
    
  
    const layout = {
      barmode: 'group', // Configura el modo de agrupación de barras
      yaxis: {
       // title: 'Axis 1',
        side: 'left',
        showline: true,
      },
      yaxis2: {
       // title: 'Axis 2',
        overlaying: 'y',
        side: 'right',
        showline: true,
      },
      xaxies:{
        showline: true,
      }
    };

    const config = {
        staticPlot: false, // Desactiva la interactividad
        displayModeBar: false, // Oculta la barra de herramientas
        responsive: true
      };
  
    return (
      <Plot
        data={[trace1, trace2, trendline1, trendline2]}
        layout={layout}
        config={config}
      />
    );
}
