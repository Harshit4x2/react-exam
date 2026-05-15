import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateStudent, deleteStudent } from '../redux/actions/studentActions';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Form, Button, Card } from 'react-bootstrap';

const StudentDetails = () => {
  const { id } = useParams();
  const students = useSelector((state) => state.student.students);
  const student = students.find((s) => s.id === id);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    class: '',
    email: ''
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    } else {
      navigate('/');
    }
  }, [student, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateStudent(id, formData));
    navigate('/');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
      navigate('/');
    }
  };

  if (!student) return null;

  return (
    <Container className="mt-4">
      <Card className="shadow-sm border-0" style={{ borderRadius: '15px' }}>
        <Card.Body className="p-5">
          <h2 className="mb-4 text-center">Edit Student Details</h2>
          <Form onSubmit={handleUpdate}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Roll Number</Form.Label>
              <Form.Control 
                type="text" 
                name="rollNumber" 
                value={formData.rollNumber} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Class</Form.Label>
              <Form.Control 
                type="text" 
                name="class" 
                value={formData.class} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            <div className="d-flex justify-content-between">
              <Button variant="danger" onClick={handleDelete} style={{ borderRadius: '25px', padding: '10px 30px' }}>
                Delete Student
              </Button>
              <div>
                <Button variant="secondary" onClick={() => navigate('/')} className="me-2" style={{ borderRadius: '25px', padding: '10px 30px' }}>
                  Cancel
                </Button>
                <Button variant="success" type="submit" style={{ borderRadius: '25px', padding: '10px 30px' }}>
                  Update
                </Button>
              </div>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentDetails;
