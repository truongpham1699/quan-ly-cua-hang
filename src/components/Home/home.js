import {useEffect, useState} from "react";
import axios from "axios";
import {useNavigate, Link} from "react-router-dom";

export default function Home(){
    let [department, setDepartment] = useState([]);
    let [userDepartment, setUserDepartment] = useState([]);
    let [selectedDepartment, setSelectedDepartment] = useState('');
    let [search, setSearch] = useState({name: ''});
    let navigate = useNavigate();
    useEffect(() => {
        axios.get('http://localhost:9999/users')
        .then(res => {
            let departmentList = [... new Set(res.data.map(d => d.department))];
            setDepartment(departmentList);
        });
    }, []);
    function handleSelectedDepartment(departmentName) {
        setSelectedDepartment(departmentName);
        axios.get('http://localhost:9999/users').then(res => {
            let filterUser = res.data.filter(user => user.department === departmentName &&
            user.name.toLowerCase().includes(search.name.toLowerCase()));
            setUserDepartment(filterUser);
        })
    }
    function handleSearch(e) {
        let newSearch = {...search, [e.target.name]: e.target.value};
        setSearch(newSearch)
        if (selectedDepartment){
            axios.get ('http://localhost:9999/users').then(res => {
                let filtered = res.data.filter(d => d.department === selectedDepartment &&
                d.name.toLowerCase().includes(search.name.toLowerCase()));
                setUserDepartment(filtered);
            })
        }
    }
    function sortUser(){
        let sorted = [...userDepartment].sort((a, b) => a.name.localeCompare(b.name));
        setUserDepartment(sorted);
    }
    function goToAddUser() {
        navigate ('/add-user')
    }
    function handleDelete(id) {
        axios.delete(`http://localhost:9999/users/${id}`)
            .then(()=>{
            let updatedUser = userDepartment.filter(user => user.id !== id);
            setUserDepartment(updatedUser);
        })}
    return (
        <>
            <div className="list-user">
                <h2>Danh sách phòng ban</h2>
                <ul>{department.map((department, index) => (
                    <li key={index} onClick={() => handleSelectedDepartment(department)}>
                        {department}
                    </li>
                    ))}
                </ul>
            </div>
            <div className="detail-department">
                <h2 onClick={goToAddUser}>Thêm người dùng</h2>
                <input type="text" name="name" placeholder={'Tìm theo tên'} value={search.name} onChange={handleSearch}/>
                <button onClick = {sortUser}>Sắp xếp</button>
                <h3>Thành viên trong phòng:<span>{selectedDepartment}</span></h3>
                <ul>
                    {userDepartment.map(user => (
                        <li key={user.id}>
                            {user.name} - {user.role}
                            <button onClick={()=>handleDelete(user.id)}>Xóa</button>
                            <button><Link to={`http://localhost:3000/edit-user/${user.id}`}>Sửa</Link>
                        </button>
                            <button><Link to={`/detail-user/${user.id}`}>Xem</Link></button>
                        </li>
                        ))}
                </ul>
            </div>
        </>
    )
}