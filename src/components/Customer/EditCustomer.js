import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditCustomer() {
    let [customer, setCustomer] = useState({
        name: "", email: "", phone: "", address: ""
    });
    let { id } = useParams();
    let navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:9999/customers/${id}`)
            .then(res => setCustomer(res.data))
            .catch(err => console.error(err));
    }, [id]);

    function handleChange(e) {
        let { name, value } = e.target;
        setCustomer(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        axios.put(`http://localhost:9999/customers/${id}`, customer)
            .then(() => navigate("/home/customers"))
            .catch(err => console.error(err));
    }

    return (
        <form className="edit-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Sửa thông tin khách hàng</h2>
            <input className="form-input" name="name" value={customer.name} onChange={handleChange} required placeholder="Tên khách hàng" />
            <input className="form-input" name="email" value={customer.email} onChange={handleChange} required placeholder="Email" />
            <input className="form-input" name="phone" value={customer.phone} onChange={handleChange} required placeholder="Số điện thoại" />
            <input className="form-input" name="address" value={customer.address} onChange={handleChange} required placeholder="Địa chỉ" />
            <button className="form-button" type="submit">Cập nhật</button>
        </form>
    );
}
