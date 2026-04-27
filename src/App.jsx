import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import StudentRow from "./Components/StudentRow";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Sourav Joshi", score: 78 },
  { id: 2, name: "Atul Kumar", score: 25 },
  { id: 3, name: "Kaju Katli", score: 92 },
  { id: 4, name: "Piyush Joshi", score: 45 },
  { id: 5, name: "Sahil Joshi", score: 22 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: Number(newScore) } : s
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const failed = total - passed;
  const avg =
    total > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / total)
      : 0;

  return (
    <div className="app">
      <Header title="Student Scoreboard"/>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Passed</span>
          <span className="stat-value pass-text">{passed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Failed</span>
          <span className="stat-value fail-text">{failed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Class Average</span>
          <span className="stat-value">{avg}</span>
        </div>
      </div>

      <AddStudentForm onAdd={addStudent} />

      <StudentTable
        students={students}
        onUpdateScore={updateScore}
        onDelete={deleteStudent}
      />
    </div>
  );
}

export default App;