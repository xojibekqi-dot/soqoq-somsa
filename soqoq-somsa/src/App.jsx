
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Nurbek from './page/Nurbek.jsx'
import Xojibek from './page/Xojibek.jsx'
import Shoxruz from './page/Shoxruz.jsx'
import Aziz from './page/Aziz.jsx'

function App() {
  return (
    <>
      <Nurbek />

      <Routes>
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

        <Route path="/Menyu" element={<Shoxruz />} />
        <Route path="/BizHaqimizda" element={<Xojibek />} />
        <Route path="/aloqa" element={<Aziz />} />
      </Routes>
    </>
  )
}

export default App
