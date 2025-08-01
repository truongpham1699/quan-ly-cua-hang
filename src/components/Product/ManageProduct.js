import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Product.css"

export default function ManageProduct() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:9999/products")
            .then(res => setProducts(res.data))
    }, []);
    return (
        <div className="manage-product">
            <h2 className="title">Quản lý sản phẩm</h2>
            <Link to="/home/add-product" className="add-button">+ Thêm sản phẩm</Link>
            <table className="product-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Loại</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                    <th>Thao tác</th>
                </tr>
                </thead>
                <tbody>
                {products.map(p => (
                    <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>{p.price.toLocaleString()}đ</td>
                        <td>{p.stock}</td>
                        <td>
                            <Link to={`/home/detail-product/${p.id}`} className="action-link">Xem</Link> |{" "}
                            <Link to={`/home/edit-product/${p.id}`} className="action-link">Sửa</Link>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}