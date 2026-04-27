import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="table-section">
        <h2 className="section-title">Student List</h2>
        <p className="empty-msg">Koi student nahi mila. Upar se add karo!</p>
      </div>
    );
  }

  return (
    <div className="table-section">
      <h2 className="section-title">Student List</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Score</th>
            <th>Update Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <StudentRow
              key={student.id}
              student={student}
              index={index + 1}
              onUpdateScore={onUpdateScore}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;