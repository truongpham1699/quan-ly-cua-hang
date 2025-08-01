import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./User.css"

export default function DetailUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:9999/users/${id}`)
            .then(res => setUser(res.data))
            .catch(err => {
                console.error("Lỗi khi tải dữ liệu người dùng:", err);
                alert("Không thể tải thông tin người dùng.");
                navigate("/home/users");
            });
    }, [id, navigate]);

    if (!user) {
        return <p className="loading">Đang tải dữ liệu người dùng...</p>;
    }

    return (
        <div className="detail-user-container">
            <h2 className="detail-title">Thông tin chi tiết người dùng</h2>
            <ul className="user-info-list">
                <li><strong>Họ và tên:</strong> {user.name}</li>
                <li><strong>Phòng ban:</strong> {user.department}</li>
                <li><strong>Vai trò:</strong> {user.role}</li>
                <li><strong>Điểm hiệu suất:</strong> {user.performanceScore}</li>
                {user.reviews?.length > 0 && (
                    <li>
                        <strong>Đánh giá:</strong>
                        <ul className="review-list">
                            {user.reviews.map((r, index) => (
                                <li key={index}>
                                    <strong>Tiêu chí:</strong> {r.criteria} –
                                    <strong> Điểm:</strong> {r.score} –
                                    <strong> Nhận xét:</strong> {r.comment} –
                                    <strong> Ngày:</strong> {r.date}
                                </li>
                            ))}
                        </ul>
                    </li>
                )}
            </ul>
            <button className="back-button" onClick={() => navigate("/home/users")}>Quay lại</button>
        </div>
    );
}
