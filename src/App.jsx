import { useState, useCallback } from "react";
import "./App.css";

const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return { winner: board[a], line: [a, b, c] };
  }
  if (board.every(Boolean)) return { winner: "draw", line: [] };
  return null;
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [result, setResult] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });
  const [names, setNames] = useState({ X: "Player 1", O: "Player 2" });

  const click = useCallback((i) => {
    if (board[i] || result) return;
    const next = [...board];
    next[i] = turn;
    const res = checkWinner(next);
    setBoard(next);
    if (res) {
      setResult(res);
      setScores((s) =>
        res.winner === "draw"
          ? { ...s, D: s.D + 1 }
          : { ...s, [res.winner]: s[res.winner] + 1 }
      );
    } else {
      setTurn((t) => (t === "X" ? "O" : "X"));
    }
  }, [board, turn, result]);

  const reset = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setResult(null);
  };

  const fullReset = () => {
    reset();
    setScores({ X: 0, O: 0, D: 0 });
  };

  const winLine = result?.line || [];

  const statusMsg = result
    ? result.winner === "draw"
      ? "It's a draw!"
      : <span><strong>{names[result.winner]}</strong> wins! 🎉</span>
    : <span><strong>{names[turn]}</strong>'s turn ({turn})</span>;

  return (
    <div className="app">
      <h1 className="title">Tic Tac Toe</h1>

      {/* Name Inputs */}
      <div className="names">
        <input
          value={names.X}
          onChange={(e) => setNames((n) => ({ ...n, X: e.target.value }))}
          placeholder="Player 1"
        />
        <input
          value={names.O}
          onChange={(e) => setNames((n) => ({ ...n, O: e.target.value }))}
          placeholder="Player 2"
        />
      </div>

      {/* Scoreboard */}
      <div className="scoreboard">
        <div className={`score-card ${!result && turn === "X" ? "active" : ""}`}>
          <div className="score-label">
            <span className="score-mark x">X</span>
            {names.X}
          </div>
          <div className="score-num">{scores.X}</div>
        </div>

        <div className="draws-card">
          <div className="draws-label">Draws</div>
          <div className="draws-num">{scores.D}</div>
        </div>

        <div className={`score-card ${!result && turn === "O" ? "active" : ""}`}>
          <div className="score-label">
            <span className="score-mark o">O</span>
            {names.O}
          </div>
          <div className="score-num">{scores.O}</div>
        </div>
      </div>

      {/* Status */}
      <p className="status">{statusMsg}</p>

      {/* Board */}
      <div className="board">
        {board.map((val, i) => (
          <div
            key={i}
            className={[
              "cell",
              val ? val.toLowerCase() : "",
              winLine.includes(i) ? "win" : "",
              val ? "taken" : "",
              result ? "done" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => click(i)}
          >
            {val}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="actions">
        <button onClick={reset}>New Round</button>
        <button onClick={fullReset}>Reset All</button>
      </div>
    </div>
  );
}