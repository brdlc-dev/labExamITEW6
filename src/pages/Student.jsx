// src/pages/Student.jsx  (or Students.jsx)
import { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import Header from '../components/HeaderComponent';
import StudentComponent from '../components/StudentComponent';

function Student() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // Keep original user data + our formatted fields
        const formatted = data.slice(0, 10).map((user, index) => ({
          ...user, // keep all original fields (email, phone, address, company, etc.)
          studentId: user.id,
          id: user.id,
          name: user.name,
          course: ['BSIT', 'BSCS', 'BSBA', 'BSED', 'BSHM'][index % 5],
          year: (index % 4) + 1,
        }));

        setStudents(formatted);
        setFilteredStudents(formatted);
      } catch (err) {
        setError(err.message || 'Failed to load student records');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Search/filter
  useEffect(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredStudents(students);
      return;
    }

    const filtered = students.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.course.toLowerCase().includes(term)
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Optional: clear selected student after close
    // setSelectedStudent(null);
  };

  // Course stats
  const getCourseStats = () => {
    const courseCount = {};
    students.forEach((student) => {
      courseCount[student.course] = (courseCount[student.course] || 0) + 1;
    });
    return Object.entries(courseCount).map(([course, count]) => ({
      course,
      count,
    }));
  };

  const courseStats = getCourseStats();

  return (
    <div className="min-vh-100 bg-light">
      <Header />

      <div className="container py-5">
        {/* Title + Search */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-3 mb-md-0">
            Student Records
            <span className="badge bg-primary ms-2 fs-6">
              {filteredStudents.length}
            </span>
          </h2>

          <div className="input-group" style={{ maxWidth: '320px' }}>
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="Search by name or course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="text-center my-5 py-5">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted fw-medium">Fetching student data...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger alert-dismissible fade show d-flex align-items-center" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2 fs-4"></i>
            <div>{error}</div>
            <button
              type="button"
              className="btn-close"
              onClick={() => setError(null)}
              aria-label="Close"
            ></button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Main Student Table */}
            {filteredStudents.length === 0 ? (
              <div className="card text-center border-0 shadow-sm py-5">
                <div className="card-body">
                  <i className="bi bi-emoji-frown fs-1 text-muted mb-3 d-block"></i>
                  <h5 className="text-muted">No students found</h5>
                  <p className="text-muted mb-0">Try adjusting your search.</p>
                </div>
              </div>
            ) : (
              <div className="card shadow border-0 overflow-hidden mb-5">
                <StudentComponent
                  students={filteredStudents}
                  onDelete={handleDelete}
                  onView={handleView}
                />
              </div>
            )}

            {/* Stats + Courses Table */}
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card border-0 shadow-sm text-center h-100">
                  <div className="card-body">
                    <h6 className="text-muted mb-1">Total Students</h6>
                    <h3 className="fw-bold text-primary mb-0">{students.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card border-0 shadow-sm text-center h-100">
                  <div className="card-body">
                    <h6 className="text-muted mb-1">Matching Records</h6>
                    <h3 className="fw-bold text-info mb-0">{filteredStudents.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card border-0 shadow-sm text-center h-100">
                  <div className="card-body">
                    <h6 className="text-muted mb-1">Courses Offered</h6>
                    <h3 className="fw-bold text-success mb-0">{courseStats.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="card shadow border-0">
                  <div className="card-header bg-light fw-semibold">
                    Courses Enrollment Overview
                  </div>
                  <div className="card-body p-0">
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Course</th>
                            <th className="text-center">Enrolled Students</th>
                            <th className="text-center">Percentage</th>
                          </tr>
                        </thead>
                        <tbody>
                          {courseStats.map(({ course, count }) => {
                            const percentage = students.length > 0 
                              ? ((count / students.length) * 100).toFixed(1) 
                              : 0;
                            return (
                              <tr key={course}>
                                <td className="fw-medium">{course}</td>
                                <td className="text-center">{count}</td>
                                <td className="text-center">
                                  <span className="badge bg-secondary-subtle text-secondary">
                                    {percentage}%
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Student Details Modal */}
        <Modal
          show={showModal}
          onHide={handleCloseModal}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Student Details</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {selectedStudent && (
              <div className="row g-3">
                <div className="col-12">
                  <h4 className="fw-bold text-success">{selectedStudent.name}</h4>
                  <p className="text-muted mb-1">Student ID: {selectedStudent.studentId}</p>
                </div>

                <div className="col-md-6">
                  <strong>Course:</strong>
                  <p className="mb-2">{selectedStudent.course} • Year {selectedStudent.year}</p>

                  <strong>Email:</strong>
                  <p className="mb-2">
                    <a href={`mailto:${selectedStudent.email}`}>{selectedStudent.email}</a>
                  </p>

                  <strong>Phone:</strong>
                  <p className="mb-2">{selectedStudent.phone}</p>

                  <strong>Website:</strong>
                  <p className="mb-0">
                    <a href={`https://${selectedStudent.website}`} target="_blank" rel="noopener noreferrer">
                      {selectedStudent.website}
                    </a>
                  </p>
                </div>

                <div className="col-md-6">
                  <strong>Address:</strong>
                  <p className="mb-2">
                    {selectedStudent.address?.suite}, {selectedStudent.address?.street}<br />
                    {selectedStudent.address?.city}, {selectedStudent.address?.zipcode}
                  </p>

                  <strong>Company:</strong>
                  <p className="mb-2">{selectedStudent.company?.name}</p>

                  <strong>Catch Phrase:</strong>
                  <p className="mb-0 fst-italic text-muted">
                    "{selectedStudent.company?.catchPhrase}"
                  </p>
                </div>
              </div>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

export default Student;