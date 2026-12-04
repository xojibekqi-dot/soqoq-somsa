import React from 'react'
import Nurbek from './page/nurbek'
import Xojibek from './page/xojibek'
import Aziz from './page/aziz'
import { Routes, Route } from "react-router-dom";
import Shoxruz from './page/Shoxruz';

const App = () => {
  return (
    <>
    <Nurbek/>
    <Routes>
      <Route path="" element={<><Shoxruz /> <Xojibek /> <Aziz /></>} />
      
    

    </Routes>
   
    </>
  )
}

export default App;