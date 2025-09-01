import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Separator } from "../ui/separator";

export const LearnPropsState = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const examplePropsCode = `
    type ButtonProps = {
        label: string; // Tipe data prop 'label' adalah string
        color?: string; // Tipe data prop 'color' adalah string, opsional
    }
    function Button({ label, color = "blue" }: ButtonProps) {
        return <button style={{ backgroundColor: color }}>{label}</button>;
    }
    export default Button;

    // Penggunaan komponen dengan props
    function App() {
        return (
            <div>
                <Button label="Klik Saya" color="red" />
            </div>
        );
    }
    `

    const exampleStateCode = `
    import { useState } from "react";

    function Counter() {
        const [count, setCount] = useState<number>(0);

        return (
            <div>
                <p>Hitungan: {count}</p>
                <button onClick={() => setCount(count + 1)}>Tambah</button>
            </div>
        );
    }
    `
    const examplePropsStateCombined = `
    type CounterProps = {
        start?: number; // props optional, default = 0
    };

    function Counter({ start = 0 }: CounterProps) {
        const [count, setCount] = useState<number>(start);

        return (
            <div>
                <p>Hitungan: {count}</p>
                <button onClick={() => setCount(count + 1)}>Tambah</button>
            </div>
        );
    }

    function App() {
        return (
            <>
                <Counter start={5} />   {/* mulai dari 5 */}
                <Counter start={100} /> {/* mulai dari 100 */}
                <Counter />             {/* default 0 */}
            </>
        );
    }

    `
    return (
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }} {...props}>
            <h1 className="text-lg font-bold">Belajar Props & State di React</h1>

            {/* Props */}
            <h2 className="text-md font-bold mt-8">1. Props</h2>
            <p>Props (properties) adalah cara untuk mengirim data dari komponen induk ke komponen anak. sifatnya <strong>read only</strong>, alias di dalam komponent penerimannya tidak boleh di ubah langsung:</p>
            <SyntaxHighlighter language="tsx" style={oneDark}>
                {examplePropsCode}
            </SyntaxHighlighter>
            <p>Contoh penggunaan komponen dengan props:</p>
            <SyntaxHighlighter language="tsx" style={oneDark}>
                {`<Greeting name="Fadhly" />`}
            </SyntaxHighlighter>

            {/* State */}
            <h2 className="text-md font-bold mt-8">2. State</h2>
            <p>Variabel yang dimiliki dan dikelola internal oleh komponen. Bisa berubah seiring interaksi user atau logic program. Dideklarasikan pakai <code className="bg-accent rounded">useState</code>.</p>
            <SyntaxHighlighter language="tsx" style={oneDark}>
                {exampleStateCode}
            </SyntaxHighlighter>

            {/* perbadingan */}
            <h2 className="text-md font-bold mt-8">Perbandingan Props & State</h2>
            <table className="table-auto border-collapse border rounded w-full text-left">
                <thead>
                    <tr>
                        <th className="border px-4 py-2">Perbedaan</th>
                        <th className="border px-4 py-2">Props</th>
                        <th className="border px-4 py-2">State</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border px-4 py-2">Sumber data</td>
                        <td className="border px-4 py-2">Dikirim dari luar (parent)</td>
                        <td className="border px-4 py-2">Dikelola di dalam komponen itu sendiri</td>
                    </tr>
                    <tr>
                        <td className="border px-4 py-2">Bisa diubah?</td>
                        <td className="border px-4 py-2">Tidak boleh diubah di dalam komponen</td>
                        <td className="border px-4 py-2">Bisa diubah dengan <code className="bg-accent rounded">setState</code> (misal <code className="bg-accent rounded">setCount</code>)</td>
                    </tr>
                    <tr>
                        <td className="border px-4 py-2">Kegunaan</td>
                        <td className="border px-4 py-2">Memberi data/config ke child</td>
                        <td className="border px-4 py-2">Menyimpan data yang bisa berubah di runtime</td>
                    </tr>
                    <tr>
                        <td className="border px-4 py-2">Contoh</td>
                        <td className="border px-4 py-2">Label tombol, warna, teks</td>
                        <td className="border px-4 py-2">Jumlah klik, status login, form input</td>
                    </tr>
                </tbody>
            </table>
            <Separator className="my-8" />
            <p className="mb-8">Kalau digabung, props + state bisa saling melengkapi. Contoh:</p>
            <SyntaxHighlighter language="tsx" style={oneDark}>
                {examplePropsStateCombined}
            </SyntaxHighlighter>
            <h2 className="text-md font-bold mt-8">Kesimpulan</h2>
            <p>Singkatnya, <strong>props</strong> untuk <em>mengirim data ke komponen</em>, sedangkan <strong>state</strong> untuk <em>menyimpan data yang bisa berubah di dalam komponen</em>.</p>
            <p className="mt-4">Dengan memahami perbedaan ini, kamu bisa mengelola data di aplikasi React dengan lebih efektif!</p>
        </div>
    );
};
