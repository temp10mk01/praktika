import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const navigateHome = () => {
    navigate("/")
  }

  const navigateAdd = () => {
    navigate("/add")
  }

  return (
    <div id='nav-bar'>
      <button id='nav-btn-home' onClick={navigateHome}>Home</button>
      <button id='nav-btn-add' onClick={navigateAdd}>Add Item</button>
    </div>
  );
}
