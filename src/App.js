import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { restoreSession } from './redux/actions/authActions';
import './App.css';

import Navbar from './components/Navbar';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import Login from './components/Login';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <Router>
      <div className="App bg-light" style={{ minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={
              <PrivateRoute>
                <StudentList />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/add" 
            element={
              <PrivateRoute>
                <StudentForm />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/student/:id" 
            element={
              <PrivateRoute>
                <StudentDetails />
              </PrivateRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
