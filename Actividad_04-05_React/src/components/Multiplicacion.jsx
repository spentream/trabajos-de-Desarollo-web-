import React from 'react';

export default function Multiplicacion({ numero, limite }) {
  // Validar que los números sean positivos
  if (numero <= 0 || limite <= 0) {
    return <p>Por favor, ingresa números positivos.</p>;
  }

  // Generar la tabla de multiplicar
  const tabla = [];
  for (let i = 1; i <= limite; i++) {
    tabla.push(
      <li key={i}>
        {numero} x {i} = {numero * i}
      </li>
    );
  }

  return (
    <div>
      <h3>Tabla de multiplicar del {numero} hasta {numero} x {limite}</h3>
      <ul>{tabla}</ul>
    </div>
  );
}
