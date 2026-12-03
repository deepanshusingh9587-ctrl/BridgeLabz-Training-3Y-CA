
import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

function App() {

    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [mode, setMode] = useState("list");

    // Load students manually
    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            alert("Unable to load students!");
            console.log(error);
        }
    };

    // Add student
    const handleAdd = () => {
        setSelectedStudent(null);
        setMode("form");
    };

    // Edit student
    const handleEdit = (student) => {
        setSelectedStudent(student);
        setMode("form");
    };

    // Save student
    const handleSave = async (student) => {
        try {
            if (selectedStudent) {
                await updateStudent(selectedStudent.id, student);
                alert("Student updated successfully!");
            } else {
                await addStudent(student);
                alert("Student added successfully!");
            }

            setSelectedStudent(null);
            setMode("list");

        } catch (error) {
            alert("Unable to save student!");
            console.log(error);
        }
    };

    // Delete student
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete?"
        );

        if (confirmDelete) {
            try {
                await deleteStudent(id);
                alert("Student deleted successfully!");
            } catch (error) {
                alert("Unable to delete student!");
                console.log(error);
            }
        }
    };

    // View student
    const handleView = (student) => {
        setSelectedStudent(student);
        setMode("details");
    };

    return (
        <div>
            {mode === "list" && (
                <StudentList
                    students={students}
                    onLoad={loadStudents}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                />
            )}

            {mode === "form" && (
                <StudentForm
                    selectedStudent={selectedStudent}
                    onSubmit={handleSave}
                    onCancel={() => {
                        setSelectedStudent(null);
                        setMode("list");
                    }}
                />
            )}

            {mode === "details" && (
                <StudentDetails
                    student={selectedStudent}
                    onBack={() => {
                        setSelectedStudent(null);
                        setMode("list");
                    }}
                />
            )}
        </div>
    );
}

export default App;
