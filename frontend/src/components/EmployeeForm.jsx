import { useNavigate } from 'react-router-dom';

import React, { useState } from "react";
import axios from "axios";
import './EmployeeForm.css';


export default function EmployeeForm() {

const navigate = useNavigate();

    const [form, setForm] = useState({
        emp_no: "",
        name: "",
        furigana: "",
        office: "",
        department: "",
        position: "",
        status: "1", // 1=有効, 0=無効
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8000/api/employees", form);
            alert("登録しました");
            setForm({
                emp_no: "",
                name: "",
                furigana: "",
                office: "",
                department: "",
                position: "",
                status: "1",
            });
        } catch (error) {
            alert("登録エラー");
            console.error(error);
        }
    };

    return (
       <div>
            <h2>社員マスター登録</h2>
            <form onSubmit={handleSubmit}>

                <label>従業員番号</label>
                <input name="emp_no" value={form.emp_no} onChange={handleChange} />

                <label>氏名</label>
                <input name="name" value={form.name} onChange={handleChange} />

                <label>ふりがな</label>
                <input name="furigana" value={form.furigana} onChange={handleChange} />

                <label>営業所</label>
                <select name="office" value={form.office} onChange={handleChange}>
                    <option value="">選択してください</option>
                    <option value="東京">東京</option>
                    <option value="大阪">大阪</option>
                </select>

                <label>部門</label>
                <select name="department" value={form.department} onChange={handleChange}>
                    <option value="">選択してください</option>
                    <option value="総務">総務</option>
                    <option value="営業">営業</option>
                </select>

                <label>職種</label>
                <select name="position" value={form.position} onChange={handleChange}>
                    <option value="">選択してください</option>
                    <option value="正社員">正社員</option>
                    <option value="パート">パート</option>
                </select>

                <label>有効/無効</label>
                <select name="status" value={form.status} onChange={handleChange}>
                    <option value="1">有効</option>
                    <option value="0">無効</option>
                </select>

                <button type="submit">登録</button>
                <button type="button" onClick={() => navigate('/employees')}>
  一覧表示
</button>

            </form>
        </div>
    );
}
