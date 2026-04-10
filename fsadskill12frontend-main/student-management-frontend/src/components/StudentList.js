import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/StudentService";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    setLoading(true);
    getStudents()
      .then((res) => {
        setStudents(res.data);
        setError(null);
      })
      .catch((err) => {
        setError("Failed to load students");
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const removeStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(id)
        .then(() => loadStudents())
        .catch((err) => {
          setError("Failed to delete student");
          console.error(err);
        });
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Students Directory</h1>
        <p className="subtitle">Manage and view all enrolled students</p>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {!loading && students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h2>No Students Yet</h2>
          <p>Start by adding your first student</p>
        </div>
      ) : (
        <div className="card-grid">
          {students.map((student) => (
            <div className="card" key={student.id}>
              <div className="card-header">
                <div className="student-avatar">{student.name.charAt(0).toUpperCase()}</div>
                <button
                  className="btn-delete"
                  onClick={() => removeStudent(student.id)}
                  title="Delete student"
                >
                  ✕
                </button>
              </div>
              <div className="card-content">
                <h3 className="student-name">{student.name}</h3>
                <div className="student-info">
                  <p>
                    <span className="info-label">Email:</span>
                    <span className="info-value">{student.email}</span>
                  </p>
                  <p>
                    <span className="info-label">Course:</span>
                    <span className="info-value">{student.course}</span>
                  </p>
                </div>
              </div>
              <div className="card-footer">
                <button
                  className="btn-danger"
                  onClick={() => removeStudent(student.id)}
                >
                  Delete Student
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentList;
