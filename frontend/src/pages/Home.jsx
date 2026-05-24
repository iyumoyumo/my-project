import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h1>メニュー</h1>

      <div className="home-container">
        <button className="home-btn" onClick={() => navigate("/master")}>マスター登録</button>
        <button className="home-btn" onClick={() => navigate("/mapsearch")}>
  行程作成
</button>

        <button className="home-btn" onClick={() => navigate("/readnote")}>
          Readnote
        </button>
      </div>
    </div>
  );
}
