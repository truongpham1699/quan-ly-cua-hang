import {useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";

export default function Register() {
    let [newUser, setNewUser] = useState({
        name:'',
        username:'',
        password:'',
        department:'',
        role:''
    })
    let navigate = useNavigate();
    function handleChange(e) {
        setNewUser({...newUser, [e.target.name]: e.target.value});
    }
    function handleRegister() {
        if (!newUser.name || !newUser.username || !newUser.password || !newUser.department || !newUser.role ) {
            alert ('Điền điền đầy đủ thông tin')
            return;
        }
        axios.post('http://localhost:9999/users', newUser)
        .then(res => {
            alert ('Đăng ký thành công')
            navigate('/login')
        })
    }
    function handleLogin() {
        navigate('/login')
    }
    return (
        <>
            <h2>Register</h2>
            <input type="text" name={"name"} placeholder={'Tên thành viên'} value={newUser.name} onChange={handleChange} /><br/>
            <input type="text" name={"username"} placeholder={'Tài khoản'} value={newUser.username} onChange={handleChange} /><br/>
            <input type="password" name={"password"} placeholder={'Mật khẩu'} value={newUser.password} onChange={handleChange} /><br/>
            <input type="text" name={"department"} placeholder={'Phòng ban'} value={newUser.department} onChange={handleChange} /><br/>
            <input type="text" name={"role"} placeholder={'Chức vụ'} value={newUser.role} onChange={handleChange} /><br/>
            <button onClick={handleRegister}>Đăng ký</button>
            <button onClick={handleLogin}>Đăng nhập</button>
        </>
    )
}