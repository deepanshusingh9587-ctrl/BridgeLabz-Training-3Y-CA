
import { useState } from "react";

function StudentForm({ onSubmit, onCancel, selectedStudent }) {

    const [name, setName] = useState(selectedStudent ? selectedStudent.name : "");
    const [section, setSection] = useState(selectedStudent ? selectedStudent.section : "");
    const [marks, setMarks] = useState(selectedStudent ? selectedStudent.marks : "");
    const [grade, setGrade] = useState(selectedStudent ? selectedStudent.grade : "");

    const handleSubmit = (e) => {
        e.preventDefault();

        const student = {
            name,
            section,
            marks: Number(marks),
            grade
        };

        onSubmit(student);
    };

    return (
        <div>
            <h2>{selectedStudent ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Section: </label>
                    <input
                        type="text"
                        value={section}
                        onChange={(e) => setSection(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Marks: </label>
                    <input
                        type="number"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                        min="0"
                        max="100"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Grade: </label>
                    <input
                        type="text"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        required
                    />
                </div>

                <br />

                <button type="submit">Save Student</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </form>
        </div>
    );
}

export default StudentForm;
