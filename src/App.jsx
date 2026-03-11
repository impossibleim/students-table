import { useState, useEffect } from "react";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import studentsData from "./data/students.json";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Load JSON data
  useEffect(() => {
    setStudents(studentsData);
  }, []);

  // ADD student
  const addStudent = (student) => {

    const newStudent = {
      id: Date.now(),
      ...student
    };

    setStudents([...students, newStudent]);
  };

  // UPDATE student
  const updateStudent = (updated) => {

    const updatedList = students.map((s) =>
      s.id === updated.id ? updated : s
    );

    setStudents(updatedList);
    setEditingStudent(null);
  };

  // DELETE student
  const deleteStudent = (id) => {

    if (window.confirm("Delete this student?")) {

      const filtered = students.filter((s) => s.id !== id);
      setStudents(filtered);

    }

  };

  return (

    <div className="container">

      <h1>Students Table</h1>

      <div className="dashboard">

        <div className="card">
          <h4>Total Students</h4>
          <h2>{students.length}</h2>
        </div>

        <div className="card">
          <h4>Average Age</h4>
          <h2>
            {students.length > 0
              ? Math.round(
                  students.reduce((sum, s) => sum + Number(s.age), 0) /
                  students.length
                )
              : 0}
          </h2>
        </div>

      </div>

      <StudentForm
        addStudent={addStudent}
        editingStudent={editingStudent}
        updateStudent={updateStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        setEditingStudent={setEditingStudent}
      />

    </div>

  );
}

export default App;