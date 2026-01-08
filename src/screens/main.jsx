import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getDataProducts } from '../adapters/productAdapter'
import BasicTable from '../components/basicTable/basicTable';
import BiaxialChart from '../components/chart/BiaxialChart';
import { BiAxial2 } from '../components/chart/BiAxial2';
import { HeatMap } from '../components/chart/HeatMap';



const label = [
    { title: 'title 1'},
    { title: 'title 2'},
    { title: 'title 3'},
    { title: 'title 4'},
    { title: 'title 5'},
]

const Main = () => {
  
  //const products = useSelector()
  useEffect(() => {
    getDataProducts();
  })

  function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
  }
  const rows = [
    createData('Hola ', 159, 6.0, 24, 4.0),
    createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
    createData('Eclair', 262, 16.0, 24, 6.0),
    createData('Cupcake', 305, 3.7, 67, 4.3),
    createData('Gingerbread', 356, 16.0, 49, 3.9),
  ];

  return (
    <Grid style={{paddingTop:'100px'}}>
      <HeatMap/>
    </Grid>
  )
}

export default Main