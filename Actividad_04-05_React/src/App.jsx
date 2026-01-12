import Multiplicacion from './components/Multiplicacion';

function App() {
  return (
    <div>
      <h1>Ejemplo de tabla de multiplicar</h1>
      <Multiplicacion numero={5} limite={10} />
      <Multiplicacion numero={7} limite={15} />
    </div>
  );
}

export default App;

