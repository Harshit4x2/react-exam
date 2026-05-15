import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudents } from '../redux/actions/studentActions';
import { Container, Table, Spinner, Alert, Form, InputGroup, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaSort, FaSortUp, FaSortDown, FaSearch } from 'react-icons/fa';

const StudentList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { students, loading, error } = useSelector((state) => state.student);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnName) => {
    if (sortConfig.key !== columnName) {
      return <FaSort className="text-muted ms-1" />;
    }
    if (sortConfig.direction === 'ascending') {
      return <FaSortUp className="ms-1" />;
    }
    return <FaSortDown className="ms-1" />;
  };

  const sortedStudents = [...students].sort((a, b) => {
    if (sortConfig.key) {
      const valA = a[sortConfig.key].toString().toLowerCase();
      const valB = b[sortConfig.key].toString().toLowerCase();
      if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
    }
    return 0;
  });

  const filteredStudents = sortedStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Loading student data...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error loading data</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Student Directory</h2>
        <Button variant="primary" onClick={() => navigate('/add')} style={{ borderRadius: '25px' }}>
          + Add New Student
        </Button>
      </div>

      <div className="mb-4 shadow-sm" style={{ borderRadius: '25px', overflow: 'hidden' }}>
        <InputGroup>
          <InputGroup.Text className="bg-white border-end-0">
            <FaSearch className="text-muted" />
          </InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Search by name, roll number, or class..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border-start-0 py-2"
            style={{ boxShadow: 'none' }}
          />
        </InputGroup>
      </div>

      <div className="table-responsive shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
        <Table hover className="mb-0 bg-white align-middle">
          <thead className="bg-light">
            <tr>
              <th style={{ cursor: 'pointer', padding: '15px' }} onClick={() => handleSort('name')}>
                Name {getSortIcon('name')}
              </th>
              <th style={{ cursor: 'pointer', padding: '15px' }} onClick={() => handleSort('rollNumber')}>
                Roll Number {getSortIcon('rollNumber')}
              </th>
              <th style={{ cursor: 'pointer', padding: '15px' }} onClick={() => handleSort('class')}>
                Class {getSortIcon('class')}
              </th>
              <th style={{ padding: '15px' }}>Email</th>
              <th style={{ padding: '15px' }} className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td className="fw-bold" style={{ padding: '15px' }}>{student.name}</td>
                  <td style={{ padding: '15px' }}>{student.rollNumber}</td>
                  <td style={{ padding: '15px' }}>
                    <span className="badge bg-info text-dark" style={{ borderRadius: '10px' }}>
                      {student.class}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }} className="text-muted">{student.email}</td>
                  <td style={{ padding: '15px' }} className="text-center">
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      onClick={() => navigate(`/student/${student.id}`)}
                      style={{ borderRadius: '20px' }}
                    >
                      View / Edit
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-5 text-muted">
                  No students found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </Container>
  );
};

export default StudentList;
