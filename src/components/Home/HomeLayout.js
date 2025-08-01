import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomeLayout.css";

export default function HomeLayout() {
    let navigate = useNavigate();

    useEffect(() => {
        let user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem("user");
        navigate("/login");
    }

    return (
        <div className="layout-container">
            <header className="layout-header">
                <div className="header-content">
                    <h2 className="header-title">Trang quản lý cửa hàng</h2>
                    <nav className="layout-nav">
                        <Link to="/home/users">Quản lý người dùng</Link>
                        <Link to="/home/customers">Quản lý khách hàng</Link>
                        <Link to="/home/products">Quản lý sản phẩm</Link>
                    </nav>
                </div>
                <button className="logout-button" onClick={handleLogout}>
                    Đăng xuất
                </button>
            </header>

            <main className="layout-main">
                <Outlet />
            </main>

            <footer className="layout-footer">
                <p>© 2025 - Quản lý cửa hàng</p>
            </footer>
        </div>
    );
}
