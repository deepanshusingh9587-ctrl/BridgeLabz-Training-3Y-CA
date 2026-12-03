
function StudentDetails({ student, onBack }) {

    if (!student) {
        return <p>No student selected</p>;
    }

    return (
        <div>
            <h2>Student Details</h2>

            <p><b>Name:</b> {student.name}</p>

            <p><b>Section:</b> {student.section}</p>

            <p><b>Marks:</b> {student.marks}</p>

            <p><b>Grade:</b> {student.grade}</p>

            <button onClick={onBack}>Back to Students</button>
        </div>
    );
}

export default StudentDetails;
