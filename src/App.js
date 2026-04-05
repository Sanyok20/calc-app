import React, { useState } from "react";
import "./App.css";

const emptyBoard = Array(9).fill(null);

function calculateWinner(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
  ];

  for (let [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function getEmptyCells(board) {
  return board.map((v,i) => v === null ? i : null).filter(v => v !== null);
}

export default function App() {
  const [board, setBoard] = useState(emptyBoard);
  const [isUserTurn, setIsUserTurn] = useState(true);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(cell => cell !== null);

  function computerMove(newBoard) {
    const empty = getEmptyCells(newBoard);
    const move = empty[Math.floor(Math.random() * empty.length)];
    if (move !== undefined) newBoard[move] = "O";
    return newBoard;
  }

  function handleClick(i) {
    if (board[i] || winner) return;

    const newBoard = [...board];
    newBoard[i] = "X";

    const afterComputer = calculateWinner(newBoard)
      ? newBoard
      : computerMove(newBoard);

    setBoard([...afterComputer]);
  }

  function resetGame() {
    setBoard(emptyBoard);
  }

  return (
    <div className="game">
      <h1>Хрестики-Нулики</h1>

      <div className="board">
        {board.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell}
          </div>
        ))}
      </div>

      <h2>
        {winner
          ? `Переміг: ${winner}`
          : isDraw
          ? "Нічия"
          : "Твій хід (X)"}
      </h2>

      <button onClick={resetGame}>Нова гра</button>
    </div>
  );
}