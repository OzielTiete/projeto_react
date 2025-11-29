import { useState } from "react";

function App() {
    const [altura, setAltura] = useState<number | "">("");
    const [peso, setPeso] = useState<number | "">("");

    const alturaM = typeof altura === "number" ? altura / 100 : 0;
    const imc = alturaM > 0 ? (peso as number) / (alturaM * alturaM) : 0;

    const classificacao =
    imc === 0
        ? ""
        : imc < 18.5
        ? "Magreza"
        : imc < 25
        ? "Normal"
        : imc < 30
        ? "Sobrepeso"
        : "Obesidade";

    return (
        <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
        <h1>Calculadora de IMC</h1>

        <label>
        Altura (cm):
        <input
            type="number"
            value={altura}
            onChange={(e) =>
            setAltura(e.target.value === "" ? "" : Number(e.target.value))
            }
            />
        </label>

        <br />

        <label>
        Peso (kg):
        <input
            type="number"
            value={peso}
            onChange={(e) =>
            setPeso(e.target.value === "" ? "" : Number(e.target.value))
            }
        />
        </label>

        <br />

        {imc > 0 && (
        <div>
            <p>IMC: {imc.toFixed(2)}</p>
            <p>Classificação: {classificacao}</p>
        </div>
        )}
    </div>
    );
}

export default App;
