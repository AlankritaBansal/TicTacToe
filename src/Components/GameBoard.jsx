import { useState } from "react";

const initialBoardGame = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function GameBoard() {

    useState()

    return <ol id="game-board">
        { initialBoardGame.map((row, rowIndex)=> <li key={rowIndex}>
            <ol>
                {row.map((playerSymbol, colIndex)=> (
                    <li key={colIndex}>
                        <button>{playerSymbol}</button>
                    </li>
                ))}
            </ol>
        </li>)}
    </ol>
}