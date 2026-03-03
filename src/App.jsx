

import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import BlogList from './components/BlogList';
import About from './components/About';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Layout from './components/Layout';
import Login from './components/Login';
import Newblog from './components/Newblog';
import PostDetails from './components/PostDetails';

function App() {






  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='login' element={<Login />} />
        <Route path='newblog' element={<Newblog />} />
        <Route path='/post/:id' element={<PostDetails />} />
      </Route>
    </Routes>
  );
}



export default App;
