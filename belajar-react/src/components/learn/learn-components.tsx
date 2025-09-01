// src/LearnComponents.tsx
import React from "react";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const LearnComponents = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const [count, setCount] = useState<number>(0);

  const codeExample = `
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Hitungan: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
    </div>
  );
}

export default Counter;
  `;

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }} {...props}>
      <h1>Belajar Komponen React</h1>
      <p>
        Komponen adalah blok utama React. Mari kita lihat bagian-bagiannya:
      </p>

      {/* Import */}
      <h2>1. Import</h2>
      <p>Digunakan untuk mengambil fungsi atau library dari luar. Contoh:</p>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {`import { useState } from "react";`}
      </SyntaxHighlighter>

      {/* Fungsi Komponen */}
      <h2>2. Fungsi Komponen</h2>
      <p>Komponen biasanya berupa function yang namanya huruf besar di awal:</p>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {`function Button() {
  return <button>Klik aku</button>;
}`}
      </SyntaxHighlighter>

      {/* State */}
      <h2>3. State</h2>
      <p>State adalah variabel dinamis yang bisa berubah tanpa reload halaman:</p>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {`const [count, setCount] = useState<number>(0);`}
      </SyntaxHighlighter>

      <p>Contoh interaktif:</p>
      <div
        style={{
          padding: "16px",
          borderRadius: "8px",
          marginTop: "8px",
        }}
      >
        <p>Hitungan: {count}</p>
        <button
          style={{
            marginTop: "8px",
            padding: "8px 16px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={() => setCount(count + 1)}
        >
          Tambah
        </button>
      </div>

      {/* Full Example */}
      <h2>4. Full Example</h2>
      <SyntaxHighlighter language="tsx" style={oneDark}>
        {codeExample}
      </SyntaxHighlighter>
    </div>
  );
};

export default LearnComponents;
