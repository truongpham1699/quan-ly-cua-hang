import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Login from "./components/User/login"
import Register from "./components/User/register";
import Home from "./components/Home/home";
import EditUser from "./components/User/edituser";
import AddUser from "./components/User/adduser";
import DetailUser from "./components/User/detailuser";
function App() {
  return (
      <BrowserRouter>
        <nav>
            <Link to="/home">Home</Link>
            <Link to="/users">Quản Lý người dùng</Link>
            <Link to="/products">Quản Lý sản phẩm</Link>
            <Link to="/customers">Quản Lý sản phẩm</Link>
        </nav>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />
            <Route path="/add-user" element={<AddUser />} />
            <Route path="edit-user/:id" element={<EditUser />} />
            <Route path="/detail-user/:id" element={<DetailUser />} />
        </Routes>
      </BrowserRouter>
  );
}
export default App;
