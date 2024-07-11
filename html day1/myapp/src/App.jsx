import { Routes, Route } from "react-router-dom"
import Home from "./home"
import Single from "./single"


const App = () => {
  return (
    <Routes>
      <Route index path="/" element={<Home />}></Route>
      <Route index path="/todo/:id" element={<Single/>}></Route>
    </Routes>
  )
}

export default App