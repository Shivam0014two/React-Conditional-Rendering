import React from "react";

function AttendanceList() {
  const students = [
    { name: "Rahul", isPresent: true },
    { name: "Anita", isPresent: false },
    { name: "Sohail", isPresent: true },
    { name: "Priya", isPresent: false }
  ];

  return (
    <ul className="list-group">
      {students.map((student, index) => (
        <li
          key={index}
          className={`list-group-item ${
            student.isPresent ? "list-group-item-success" : "list-group-item-danger"
          }`}
        >
          {student.name}
        </li>
      ))}
    </ul>
  );
}

export default AttendanceList;

