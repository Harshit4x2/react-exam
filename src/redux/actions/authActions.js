export const login = (username, password) => {
  return (dispatch) => {
    // Mock authentication
    if (username === 'admin' && password === 'admin') {
      const user = { username: 'admin', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(user));
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } else {
      alert('Invalid credentials. Use admin/admin');
    }
  };
};

export const logout = () => {
  return (dispatch) => {
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
  };
};

// Action to restore session on reload
export const restoreSession = () => {
  return (dispatch) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    }
  };
};
