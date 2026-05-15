const initialState = {
  students: [],
  loading: false,
  error: null
};

const studentReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_STUDENTS_REQUEST':
    case 'ADD_STUDENT_REQUEST':
    case 'UPDATE_STUDENT_REQUEST':
    case 'DELETE_STUDENT_REQUEST':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'FETCH_STUDENTS_SUCCESS':
      return {
        ...state,
        loading: false,
        students: action.payload
      };
    case 'ADD_STUDENT_SUCCESS':
      return {
        ...state,
        loading: false,
        students: [...state.students, action.payload]
      };
    case 'UPDATE_STUDENT_SUCCESS':
      return {
        ...state,
        loading: false,
        students: state.students.map((student) =>
          student.id === action.payload.id ? action.payload : student
        )
      };
    case 'DELETE_STUDENT_SUCCESS':
      return {
        ...state,
        loading: false,
        students: state.students.filter((student) => student.id !== action.payload)
      };
    case 'FETCH_STUDENTS_FAILURE':
    case 'ADD_STUDENT_FAILURE':
    case 'UPDATE_STUDENT_FAILURE':
    case 'DELETE_STUDENT_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default studentReducer;
