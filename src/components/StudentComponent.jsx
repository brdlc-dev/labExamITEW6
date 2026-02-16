// src/components/StudentComponent.jsx
import { Button } from 'react-bootstrap';

function StudentComponent({ students, onDelete, onView }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover table-striped align-middle mb-0">
        <thead className="table-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Student Name</th>
            <th scope="col">Course</th>
            <th scope="col">Year</th>
            <th scope="col" className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <th scope="row">{student.id}</th>
              <td className="fw-medium">{student.name}</td>
              <td>
                <span className="badge bg-info-subtle text-info px-3 py-2">
                  {student.course}
                </span>
              </td>
              <td>
                <span className="badge bg-secondary-subtle text-secondary px-3 py-2">
                  Year {student.year}
                </span>
              </td>
              <td className="text-end">
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="me-2"
                  onClick={() => onView(student)}
                >
                  <i className="bi bi-eye me-1"></i> View
                </Button>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => onDelete(student.id)}
                >
                  <i className="bi bi-trash me-1"></i> Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentComponent;