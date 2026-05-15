import axios from 'axios';

const API_URL = 'http://localhost:5000/students';

export const fetchStudents = () => {
  return async (dispatch) => {
    dispatch({ type: 'FETCH_STUDENTS_REQUEST' });
    try {
      const response = await axios.get(API_URL);
      dispatch({ type: 'FETCH_STUDENTS_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'FETCH_STUDENTS_FAILURE', payload: error.message });
    }
  };
};

export const addStudent = (studentData) => {
  return async (dispatch) => {
    dispatch({ type: 'ADD_STUDENT_REQUEST' });
    try {
      const response = await axios.post(API_URL, studentData);
      dispatch({ type: 'ADD_STUDENT_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'ADD_STUDENT_FAILURE', payload: error.message });
    }
  };
};

export const updateStudent = (id, studentData) => {
  return async (dispatch) => {
    dispatch({ type: 'UPDATE_STUDENT_REQUEST' });
    try {
      const response = await axios.put(`${API_URL}/${id}`, studentData);
      dispatch({ type: 'UPDATE_STUDENT_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'UPDATE_STUDENT_FAILURE', payload: error.message });
    }
  };
};

export const deleteStudent = (id) => {
  return async (dispatch) => {
    dispatch({ type: 'DELETE_STUDENT_REQUEST' });
    try {
      await axios.delete(`${API_URL}/${id}`);
      dispatch({ type: 'DELETE_STUDENT_SUCCESS', payload: id });
    } catch (error) {
      dispatch({ type: 'DELETE_STUDENT_FAILURE', payload: error.message });
    }
  };
};
