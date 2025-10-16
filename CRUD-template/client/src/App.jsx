import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ItemForm from "./pages/ItemForm.jsx";
import NotFound from "./pages/NotFound.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return(
  <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<ItemForm />} />
      <Route path="/edit/:id" element={<ItemForm />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
)}

export default App;