import { useEffect, useState } from "react";
import "./App.css";

function Indicador({ cor, ativo, rotulo }) {
  return (
    <div
      className="indicador"
      style={{ backgroundColor: ativo ? cor : "#d9d9d9" }}
    >
      {rotulo}
    </div>
  );
}

function App() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  return (
    <main>
      <h1>{contador}</h1>

      <div className="botoes">
        <button
          onClick={() => setContador(contador - 1)}
          disabled={contador === 0}
        >
          -1
        </button>

        <button onClick={() => setContador(contador + 1)}>+1</button>
        <button onClick={() => setContador(0)}>Zerar</button>
      </div>

      <div className="indicadores">
        <Indicador cor="#60a5fa" ativo={contador < 10} rotulo="Menor que 10" />
        <Indicador
          cor="#facc15"
          ativo={contador >= 10 && contador < 20}
          rotulo="De 10 a 19"
        />
        <Indicador cor="#f87171" ativo={contador >= 20} rotulo="20 ou mais" />
      </div>
    </main>
  );
}

export default App;
