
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

        {/* Menyu sahifasi */}
        <Route
          path="/Menyu"
          element={<Shoxruz />}
        />

        {/* Biz haqimizda sahifasi */}
        <Route
          path="/BizHaqimizda"
          element={<Xojibek />}
        />

        {/* Aloqa sahifasi */}
        <Route
          path="/aloqa"
          element={<Aziz />}
        />
      </Routes>
    </>
  )
}

export default App
