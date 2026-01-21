import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom';

import axios from 'axios'
import Header from './components/Header';
import Footer from './components/Footer';
import QuickBtn from './components/QuickBtn';
import Home from './pages/Home';
import Drama from './pages/Drama';
import Comedy from './pages/Comedy';
import Romance from './pages/Romance';
import Action from './pages/Action';
import Horror from './pages/Horror';

import UpComming from './pages/UpComming';
import RecommendDetail from './pages/RecommendDetail';
import DramaDetail from './pages/DramaDetail';
import ComedyDetail from './pages/ComedyDetail'
import RomanceDetail from './pages/RomanceDetail'
import ActionDetail from './pages/ActionDetail';
import HorrorDetail from './pages/HorrorDetail';

import './App.scss'

function App() {
  
  return (
    <>
      <Header />
          <Routes>      {/* 2. Routes : 라우트들을 감싸는 컴포넌트 */}
              <Route path="/" element={<Home />} /> {/* 3. Route : 각 경로에 대한 컴포넌트 매핑 */}
              <Route path="/drama" element={<Drama />} />
              <Route path="/comedy" element={<Comedy />} />
              <Route path="/romance" element={<Romance />} />
              <Route path="/Action" element={<Action />} />
              <Route path="/Horror" element={<Horror />} />
              <Route path="/upcomming/:id" element={<UpComming />} />
              <Route path="/recommendDetail/:id" element={<RecommendDetail />} />
              <Route path="/drama/:id" element={<DramaDetail />} />
              <Route path="/comedy/:id" element={<ComedyDetail />} />
              <Route path="/romance/:id" element={<RomanceDetail />} />
              <Route path="/ActionDetail/:id" element={<ActionDetail />} />
              <Route path="/HorrorDetail/:id" element={<HorrorDetail />} />
          </Routes>
      <Footer />
      <QuickBtn />
    </>
  )
}

export default App
