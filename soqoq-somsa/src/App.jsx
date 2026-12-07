
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Nurbek from './page/Nurbek.jsx'
import Xojibek from './page/Xojibek.jsx'
import Shoxruz from './page/Shoxruz.jsx'
import Aziz from './page/aziz.jsx'

function App() {
  return (
    <>
      {/* Navbar */}
      <Nurbek />

      {/* Sahifalar */}
      <Routes>
        {/* Bosh sahifa */}
        <Route
          path="/"
          element={
            <>
              <Shoxruz />
              <Xojibek />
              <Aziz />
            </>
          }
        />

        {/* Menyu */}
        <Route path="/Menyu" element={<Shoxruz />} />

        {/* Biz haqimizda */}
        <Route path="/BizHaqimizda" element={<Xojibek />} />

        {/* Aloqa */}
        <Route path="/aloqa" element={<Aziz />} />
      </Routes>
    </>
  )
}

export default App
