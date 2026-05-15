import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addStudent } from '../redux/actions/studentActions';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card } from 'react-bootstrap';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    class: '',
    email: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStudent = {
      ...formData,
      id: Date.now().toString() // Simple unique ID generation
    };
    dispatch(addStudent(newStudent));
    navigate('/');
  };

  return (
    <Container className="mt-4">
      <Card className="shadow-sm border-0" style={{ borderRadius: '15px' }}>
        <Card.Body className="p-5">
          <h2 className="mb-4 text-center">Add New Student</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Enter full name"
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
                placeholder="Enter roll number"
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
                placeholder="e.g., 10th Grade"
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
                placeholder="Enter email address"
              />
            </Form.Group>
            <div className="d-flex justify-content-between">
              <Button variant="secondary" onClick={() => navigate('/')} style={{ borderRadius: '25px', padding: '10px 30px' }}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" style={{ borderRadius: '25px', padding: '10px 30px' }}>
                Save Student
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentForm;
