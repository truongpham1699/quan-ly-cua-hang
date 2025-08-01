import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Product.css';

export default function AddProduct() {
    let [product, setProduct] = useState({
        name: '',
        category: '',
        price: '',
        stock: ''
    });
    let navigate = useNavigate();

    function handleChange(e) {
        let { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    }

    function handleAdd() {
        if (!product.name || !product.category || !product.price || !product.stock) {
            alert("Nhập đầy đủ thông tin");
            return;
        }
        axios.post("http://localhost:9999/products", {
            ...product,
            price: Number(product.price),
            stock: Number(product.stock),
            createdAt: new Date().toISOString()
        }).then(() => {
            alert("Đã thêm sản phẩm");
            navigate("/home/products");
        });
    }

    return (
        <div className="add-product-container">
            <h2 className="title">Thêm sản phẩm</h2>
            <div className="form-group">
                <input name="name" value={product.name} onChange={handleChange} placeholder="Tên sản phẩm" className="input" />
                <input name="category" value={product.category} onChange={handleChange} placeholder="Loại" className="input" />
                <input name="price" value={product.price} onChange={handleChange} placeholder="Giá" className="input" />
                <input name="stock" value={product.stock} onChange={handleChange} placeholder="Tồn kho" className="input" />
                <button onClick={handleAdd} className="btn-add">Thêm</button>
            </div>
        </div>
    );
}
