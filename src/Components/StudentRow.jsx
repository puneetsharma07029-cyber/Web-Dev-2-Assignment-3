import { useState } from "react";

function StudentRow({ student, index, onUpdateScore, onDelete }) {
  const [tempScore, setTempScore] = useState(student.score);
  const isPass = student.score >= 40;

  const handleUpdate = () => {
    if (tempScore === "" || isNaN(tempScore) || tempScore < 0 || tempScore > 100) {
      alert("Valid score daalo (0 se 100 ke beech)!");
      return;
    }
    onUpdateScore(student.id, tempScore);
  };

  return (
    <tr>
      <td className="rank-cell">{index}</td>
      <td className="name-cell">{student.name}</td>
      <td className="score-cell">{student.score}</td>
      <td className="update-cell">
        <input
          type="number"
          min="0"
          max="100"
          value={tempScore}
          onChange={(e) => setTempScore(e.target.value)}
          className="score-input"
        />
        <button onClick={handleUpdate} className="btn-update">
          Save
        </button>
      </td>
      <td className="status-cell">
        <span className={`badge ${isPass ? "badge-pass" : "badge-fail"}`}>
          {isPass ? "Pass" : "Fail"}
        </span>
      </td>
      <td className="action-cell">
        <button onClick={() => onDelete(student.id)} className="btn-delete">
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;