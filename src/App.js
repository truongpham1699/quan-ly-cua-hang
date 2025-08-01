import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Login from "./components/User/login";
import Register from "./components/User/register";
import ManageUser from "./components/User/manageuser";
import EditUser from "./components/User/edituser";
import AddUser from "./components/User/adduser";
import DetailUser from "./components/User/detailuser";

import ManageProduct from "./components/Product/ManageProduct";
import AddProduct from "./components/Product/AddProduct";
import EditProduct from "./components/Product/EditProduct";
import DetailProduct from "./components/Product/DetailProduct";

import ManageCustomer from "./components/Customer/ManageCustomer";
import AddCustomer from "./components/Customer/AddCustomer";
import EditCustomer from "./components/Customer/EditCustomer";
import DetailCustomer from "./components/Customer/DetailCustomer";

import HomeLayout from "./components/Home/HomeLayout";
import PrivateRoute from "./components/User/PrivateRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/home"
                    element={
                        <PrivateRoute>
                            <HomeLayout />
                        </PrivateRoute>
                    }
                >
                    <Route index element={<ManageUser />} />

                    {/*  Quản lý người dùng */}
                    <Route path="users" element={<ManageUser />} />
                    <Route path="add-user" element={<AddUser />} />
                    <Route path="edit-user/:id" element={<EditUser />} />
                    <Route path="detail-user/:id" element={<DetailUser />} />

                    {/* Quản lý sản phẩm */}
                    <Route path="products" element={<ManageProduct />} />
                    <Route path="add-product" element={<AddProduct />} />
                    <Route path="edit-product/:id" element={<EditProduct />} />
                    <Route path="detail-product/:id" element={<DetailProduct />} />

                    {/* Quản lý khách hàng */}
                    <Route path="customers" element={<ManageCustomer />} />
                    <Route path="add-customer" element={<AddCustomer />} />
                    <Route path="edit-customer/:id" element={<EditCustomer />} />
                    <Route path="detail-customer/:id" element={<DetailCustomer />} />
                </Route>
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;