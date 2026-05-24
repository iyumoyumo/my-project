import { useNavigate } from "react-router-dom";

export default function MasterMenu() {
  const navigate = useNavigate();

  return (
    <div className="master-menu">
      <h2>マスター登録メニュー</h2>

      <button className="home-btn" onClick={() => navigate("/customer")}>
        顧客マスタ登録
      </button>

      <button className="home-btn" onClick={() => navigate("/employee")}>
        社員マスタ登録
      </button>
    </div>
  );
}
