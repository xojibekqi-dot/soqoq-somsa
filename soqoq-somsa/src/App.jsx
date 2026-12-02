import React from 'react'
import Nurbek from './page/nurbek'
import Shoxruz from './page/shoxruz'
import Xojibek from './page/xojibek'
import Aziz from './page/aziz'
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
    <Nurbek/>
    <Routes>
      <Route path="/shoxruz" element={<Shoxruz />} />
      <Route path="/xojibek" element={<Xojibek />} />
      <Route path="/aziz" element={<Aziz />} />

    </Routes>
   
    </>
  )
}

export default App;