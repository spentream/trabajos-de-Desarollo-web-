import React from 'react';
import Paises from './components/Paises';
import 'bootstrap/dist/css/bootstrap.min.css'; // Importar bootstrap

function App() {
  return (
    <div className="App">
      <h1 className="text-center mt-4">Información de Países</h1>
      <Paises /> {/* Aquí se mostrarán todos los países */}
    </div>
  );
}

export default App;


