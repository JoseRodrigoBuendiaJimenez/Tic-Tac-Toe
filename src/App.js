import React, { useState } from "react";
import './styles.css';

const App = () => {
    const [tablero, setTablero] = useState(Array(9).fill(null));
    const [turnoX, setTurnoX] = useState(true); //true = X, flase = O

    const ganador = calcularGanador(tablero);
    const empate = !ganador && tablero.every(celda => celda !== null);

    const manejarClick = (index) => {
        if (ganador || tablero[index]) return; //casilla ocupada o juego terminado

        const nuevoTablero = [...tablero];
        nuevoTablero[index] = turnoX ? 'X' : 'O';
        setTablero(nuevoTablero);
        setTurnoX(!turnoX);
    };

    const reiniciar = () => {
        setTablero(Array(9).fill(null));
        setTurnoX(true);
    };

    const renderizarCasilla = (index) => (
        <button className="casilla" onClick={() => manejarClick(index)}>
            {tablero[index]}
        </button>
    );

    //Mensaje de victoria
    let mensaje;
    if (ganador) mensaje = 'VICTORIA:';
    else if (empate) mensaje = 'EMPATE';

    return(
        <div className="contenedor">
            <div className="titulo-estado">TIC TAC TOE - TURNO DE: {turnoX ? 'X' : 'O'}</div>
            <div className="tablero">
                {[0,1,2,3,4,5,6,7,8].map(i => renderizarCasilla(i))}
            </div>
            <div className="resultado">{mensaje}<br/>{ganador}</div>
            <button className="replay" onClick={reiniciar}>REPLAY</button>
        </div>
    );
};

const combinacionesGanadoras = [
    [0,1,2], [3,4,5], [6,7,8], //filas
    [0,3,6], [1,4,7], [2,5,8], //columnas
    [0,4,8], [2,4,6]           //diagonales
];

function calcularGanador(casillas) {
    for (let comb of combinacionesGanadoras){
        const [a,b,c] = comb;
        if (casillas[a] && casillas[a] === casillas[b] && casillas[a] === casillas[c])
        {
            return casillas[a];
        }
    }
    return null;
}

export default App;