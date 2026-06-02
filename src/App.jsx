import { useState } from "react";

export default function App() {
  const [equacao, setEquacao] = useState("1");
  //const [V, setV] = useState(""); //para habilitar variavel V
  const [R, setR] = useState("");
  const [I, setI] = useState("");

  return (
    <div>
      <h1>Calculadora de Equações</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>
          <input type="radio" name="grau" checked={equacao === "1"} onChange={() => setEquacao("1")} />
          V = R * I
        </label>

        <label style={{ marginLeft: "15px" }}>
          <input type="radio" name="grau" checked={equacao === "3"} onChange={() => setEquacao("3")} />
          V = R * I
        </label>
      </div>

      <hr />

      {equacao === "1" && (
        <div>
          <h3>V = R * I</h3>
          <label>R: </label>
          <input type="number" value={R} onChange={e => setR(e.target.value)} />
          <label> I: </label>
          <input type="number" value={I} onChange={e => setI(e.target.value)} />
{/* <p><strong>Resultado V:</strong> {R * I} volts</p> */}
<p><strong>Resultado V:</strong> {(R * I).toFixed(2)} volts</p>
        </div>
      )}




    </div>
  );
}
