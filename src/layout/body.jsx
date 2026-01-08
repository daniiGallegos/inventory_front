import React from 'react'
import { Container } from '@mui/material'
import {  BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Main from '../screens/main'
import Header from './header';


const Body = ({checked}) => {
  return (
    <Container>
      <Header />
      <BrowserRouter>
        <Routes>
            <Route exact path='/main' element={ <Main/> } />
            <Route path="" render={() => <Navigate to='/main' />} />
        </Routes>
      </BrowserRouter>
    </Container>
  )
}

export default (Body);