import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import './Product.css';

export default function DetailProduct() {
    let [product, setProduct] = useState(null);
    let { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:9999/products/${id}`).then(res => {
            setProduct(res.data);
        });
    }, []);

    if (!product) return <p className="loading">Đang tải dữ liệu...</p>;

    return (
        <div className="detail-container">
            <h2>Chi tiết sản phẩm</h2>
            <div className="detail-field"><strong>Tên:</strong> {product.name}</div>
            <div className="detail-field"><strong>Loại:</strong> {product.category}</div>
            <div className="detail-field"><strong>Giá:</strong> {product.price} VNĐ</div>
            <div className="detail-field"><strong>Tồn kho:</strong> {product.stock}</div>
            <div className="detail-field"><strong>Ngày tạo:</strong> {new Date(product.createdAt).toLocaleString()}</div>
            <Link to={`/home/edit-product/${product.id}`}>
                <button className="edit-button">Chỉnh sửa</button>
            </Link>
        </div>
    );
}
