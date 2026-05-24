import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/employees')
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("削除しますか？")) return;

    try {
      await axios.delete(`http://localhost:8000/api/employees/${id}`);
      alert("削除しました");
      setEmployees(employees.filter(emp => emp.id !== id));
    } catch (error) {
      console.error(error);
      alert("削除エラー");
    }
  };

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">社員一覧</h2>

      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">従業員番号</th>
            <th className="border px-4 py-2">氏名</th>
            <th className="border px-4 py-2">ふりがな</th>
            <th className="border px-4 py-2">営業所</th>
            <th className="border px-4 py-2">ステータス</th>
            <th className="border px-4 py-2">編集</th>
            <th className="border px-4 py-2">削除</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{emp.emp_no}</td>
              <td className="border px-4 py-2">{emp.name}</td>
              <td className="border px-4 py-2">{emp.furigana}</td>
              <td className="border px-4 py-2">{emp.office}</td>
              <td className="border px-4 py-2">
                {emp.status === 1 ? (
                  <span className="text-green-600 font-semibold">有効</span>
                ) : (
                  <span className="text-red-600 font-semibold">無効</span>
                )}
              </td>

              {/* 編集 */}
              <td className="border px-4 py-2 text-center">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  onClick={() => window.location.href = `/employee/edit/${emp.id}`}
                >
                  編集
                </button>
              </td>

              {/* 削除 */}
              <td className="border px-4 py-2 text-center">
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(emp.id)}
                >
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 戻るボタン */}
      <button
        onClick={() => navigate(-1)}
        className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        戻る
      </button>
    </div>
  );
}
