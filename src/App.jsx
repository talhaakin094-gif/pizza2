import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage"
import OrderPage from "./pages/OrderPage";
import SuccessPage from "./pages/SuccessPage"

function App() {
  
  return (
   <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </Router>
  
  )
}

export default App;
