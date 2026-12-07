
import React from 'react'
import { Routes, Route } from "react-router-dom"

import Nurbek from './page/Nurbek'
import Xojibek from './page/Xojibek'
import Shoxruz from './page/Shoxruz'
import Aziz from './page/aziz'

const App = () => {
  return (
    <>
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

        {/* Biz haqimizda */}
        <Route
          path="/BizHaqimizda"
          element={<Xojibek />}
        />

        {/* Aloqa */}
        <Route
          path="/aloqa"
          element={<Aziz />}
        />
      </Routes>
    </>
  )
}

export default App
