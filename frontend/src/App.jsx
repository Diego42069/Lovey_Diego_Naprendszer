import { Routes, Route } from "react-router-dom"

import Bolygok from "./Pages/Bolygok"
import UjBolygo from "./Pages/UjBolygo"
import Torles from "./Pages/Torles"

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Bolygok />}
      />

      <Route
        path="/ujbolygo"
        element={<UjBolygo />}
      />

      <Route
        path="/torles"
        element={<Torles />}
      />

    </Routes>

  )

}

export default App