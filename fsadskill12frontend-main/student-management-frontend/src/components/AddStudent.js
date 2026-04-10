import React, { useState } from "react";
import { addStudent } from "../services/StudentService";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const saveStudent = (e) => {
    e.preventDefault();
    setError(null);

    if (!student.name || !student.email || !student.course) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    addStudent(student)
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        setError("Failed to add student. Please try again.");
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container add-student-container">
      <div className="form-wrapper">
        <div className="form-header">
          <h1>Add New Student</h1>
          <p className="form-subtitle">Fill in the details below</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form className="form" onSubmit={saveStudent}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter student name..."
              value={student.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address..."
              value={student.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>
            <input
              id="course"
              name="course"
              type="text"
              placeholder="Enter course name..."
              value={student.course}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Student"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
