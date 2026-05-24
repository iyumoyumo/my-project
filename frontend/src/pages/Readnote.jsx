import { useState } from "react";
import axios from "axios";

export default function Readnote() {
  const [text, setText] = useState("");
  
const handleSubmit = async () => {
  try {
    const res = await axios.post("http://localhost:8000/api/readnote", {
      text: text,
    });
    alert("投稿しました");
    setText("");
  } catch (error) {
    console.log("エラー内容:", error);
    alert("エラーが発生しました（詳細はコンソール）");
  }
};

 

  return (
    <div style={{ padding: 20 }}>
      <h1>Readnote 投稿</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        cols={50}
        placeholder="ここに記事を書いてください"
      />

      <br /><br />
      <button onClick={handleSubmit}>投稿</button>
    </div>
  );
}
