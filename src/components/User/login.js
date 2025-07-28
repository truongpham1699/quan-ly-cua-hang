import {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Login() {
    let [loginAcc, setLoginAcc] = useState({username:'', password:''});
    let navigate = useNavigate()
    function handleChange(e) {
        setLoginAcc({ ...loginAcc, [e.target.name]: e.target.value });
    }
    function handleLogin() {
        axios.get("http://localhost:9999/users")
            .then((res) => {
                let users = res.data;
                let loginUser = null
                for (let i = 0; i < users.length; i++) {
                    if (users[i].username === loginAcc.username && users[i].password === loginAcc.password) {
                        loginUser = users[i];
                        break;
                    }
                }
                if (loginUser) {
                    alert ('Đăng nhập thành công')
                    navigate('/home');
                }else {
                    alert ('Điền lại thông tin đăng nhập')
                }
        })
    }
    function goToRegister() {
        navigate("/register");
    }
    return (
        <>
            <h2>Login</h2>
            <input type="text" placeholder={"Tên đăng nhập"} name={"username"} value={loginAcc.username}
                   onChange={handleChange} /><br/>
            <input type="password" placeholder={"Mật khẩu"} name={"password"} value={loginAcc.password}
                   onChange={handleChange} /><br/>
            <button onClick={handleLogin}>Login</button><br/>
            <button onClick={goToRegister}>Register</button>

        </>
    )
}