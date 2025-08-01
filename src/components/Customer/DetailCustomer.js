import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./Customer.css"
export default function DetailCustomer() {
    let [customer, setCustomer] = useState(null);
    let { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:9999/customers/${id}`)
            .then(res => setCustomer(res.data))
            .catch(err => console.error(err));
    }, [id]);
    if (!customer) return <p>Đang tải...</p>;
    return (
        <div className="detail-container">
            <h2>Chi tiết khách hàng</h2>
            <p><strong>ID:</strong> {customer.id}</p>
            <p><strong>Tên:</strong> {customer.name}</p>
            <p><strong>Email:</strong> {customer.email}</p>
            <p><strong>Điện thoại:</strong> {customer.phone}</p>
            <p><strong>Địa chỉ:</strong> {customer.address}</p>
        </div>
    );
}
