function StudentList() {
  const students = ["Rahul", "Anita", "Sohail", "Priya"];

  return (
    <ul className="list-group">
      {students.map((student, index) => (
        <li key={index} className="list-group-item">
          {student}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;