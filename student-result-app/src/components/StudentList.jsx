
function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
    return (
        <div>
            <h2>Student Result Management</h2>

            <button onClick={onLoad}>Load Students</button>
            <button onClick={onAdd}>Add Student</button>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Section</th>
                        <th>Marks</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length === 0 ? (
                        <tr>
                            <td colSpan="5">No students found</td>
                        </tr>
                    ) : (
                        students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.section}</td>
                                <td>{student.marks}</td>
                                <td>{student.grade}</td>
                                <td>
                                    <button onClick={() => onView(student)}>
                                        View
                                    </button>

                                    <button onClick={() => onEdit(student)}>
                                        Edit
                                    </button>

                                    <button onClick={() => onDelete(student.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;
