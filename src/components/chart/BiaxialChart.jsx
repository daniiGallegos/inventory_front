import React from 'react'
import Plot from 'react-plotly.js';


const BiaxialChart = () => {
    const data = [
        { x: 'A', y1: 10, y2: 25, target1: 15, target2: 20 },
        { x: 'B', y1: 15, y2: 20, target1: 12, target2: 18 },
        { x: 'C', y1: 7, y2: 30, target1: 10, target2: 25 },
        { x: 'D', y1: 12, y2: 18, target1: 14, target2: 22 },
      ];
    const xValues = data.map((item) => item.x);
    const y1Values = data.map((item) => item.y1);
    const y2Values = data.map((item) => item.y2);
    const target1Values = data.map((item) => item.target1);
    const target2Values = data.map((item) => item.target2);
  
    const trace1 = {
      x: xValues,
      y: y1Values,
      name: 'Axis 1',
      type: 'bar',
      yaxis: 'y1',
    };
  
    const trace2 = {
      x: xValues,
      y: y2Values,
      name: 'Axis 2',
      type: 'bar',
      yaxis: 'y2',
    };
  
    const target1 = {
      x: xValues,
      y: target1Values,
      name: 'Target 1',
      mode: 'lines',
      line: { dash: 'dash' },
      yaxis: 'y1',
    };
  
    const target2 = {
      x: xValues,
      y: target2Values,
      name: 'Target 2',
      mode: 'lines',
      line: { dash: 'dash' },
      yaxis: 'y2',
    };
  
    const layout = {
      barmode: 'group',
      yaxis: {
        title: 'Axis 1',
        side: 'left',
        showline: false,
      },
      yaxis2: {
        title: 'Axis 2',
        overlaying: 'y',
        side: 'right',
        showline: false,
      },
    };
  
    return (
      <Plot
        data={[trace1, trace2, target1, target2]}
        layout={layout}
        config={{ responsive: true }}
      />
    );
}

export default BiaxialChart