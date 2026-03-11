import { exportToExcel } from "../utils/exportExcel";

function StudentTable({ students, deleteStudent, setEditingStudent }) {

  return (
    <div>

      <button
        onClick={() => exportToExcel(students)}
        style={{marginBottom:"10px"}}
      >
        Download Excel
      </button>

      <table border="1" width="100%" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>

                <button
                  onClick={() => setEditingStudent(student)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;