import React, { useState } from "react";

const RandomWordGenerator = () => {
  const words = [ "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."];
  const [randomWord, setRandomWord] = useState("");

  const generateRandomWord = () => {
    const randomIndex = Math.floor(Math.random() * words.length);
    setRandomWord(words[randomIndex]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Câu nói truyền cảm hứng hôm nay</h1>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{randomWord || "Click the button to generate a word!"}</p>
      <button
        onClick={generateRandomWord}
        style={{padding: "10px",backgroundColor: "#1032caff",color: "white",border: "none",borderRadius: "5px",}}>
        Generate Word
      </button>
    </div>
  );
};

export default RandomWordGenerator;
