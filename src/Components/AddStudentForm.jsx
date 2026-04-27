import { useState } from "react";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Student name is required.");
      return;
    }
    if (score === "" || isNaN(score) || score < 0 || score > 100) {
      setError("Score must be lie between 0 to 100.");
      return;
    }

    onAdd(name.trim(), score);
    setName("");
    setScore("");
  };

  return (
    <div className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label htmlFor="student-name">Student Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="e.g. Anjali Gupta"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="student-score">Score (0–100)</label>
          <input
            id="student-score"
            type="number"
            placeholder="e.g. 75"
            value={score}
            min="0"
            max="100"
            onChange={(e) => setScore(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-add">
          + Add Student
        </button>
      </form>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

export default AddStudentForm;