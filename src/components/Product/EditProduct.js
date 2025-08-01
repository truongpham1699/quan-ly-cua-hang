import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./Product.css"
export default function EditProduct() {
    let [product, setProduct] = useState(null);
    let [loading, setLoading] = useState(true);
    let { id } = useParams();
    let navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:9999/products/${id}`).then(res => {
            setProduct(res.data);
            setLoading(false);
        });
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        axios.put(`http://localhost:9999/products/${id}`, product).then(() => {
            navigate("/products");
        });
    }

    if (loading || !product) return <p>Đang tải dữ liệu sản phẩm...</p>;

    return (
        <div className="edit-product-container">
            <h2>Chỉnh sửa sản phẩm</h2>
            <form className="edit-product-form" onSubmit={handleSubmit}>
                <label>Tên sản phẩm</label>
                <input name="name" value={product.name} onChange={handleChange} placeholder="Tên sản phẩm" />

                <label>Loại</label>
                <input name="category" value={product.category} onChange={handleChange} placeholder="Loại" />

                <label>Giá</label>
                <input name="price" type="number" value={product.price} onChange={handleChange} placeholder="Giá" />

                <label>Tồn kho</label>
                <input name="stock" type="number" value={product.stock} onChange={handleChange} placeholder="Tồn kho" />

                <button type="submit">Lưu</button>
            </form>
        </div>
    );
}
