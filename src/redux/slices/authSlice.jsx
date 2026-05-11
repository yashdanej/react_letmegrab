import { createSlice } from "@reduxjs/toolkit";

const getUser = () => {
  const user = JSON.parse(localStorage.getItem("myuser"));
  return user || null;
};

const allUsers = () => {
  const users = JSON.parse(localStorage.getItem("allusers"));
  return users || [];
};

const isAuthenticated = () => {
  const user = getUser();
  return !!user;
};

const initialState = {
  user: getUser(),
  allusers: allUsers(),
  isAuthenticated: isAuthenticated(),
};

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("myuser", JSON.stringify(action.payload));
    },
    logout: (state, action) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("myuser");
    },
    register: (state, action) => {
      state.allusers.push(action.payload);
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("allusers",JSON.stringify(state.allusers));
      localStorage.setItem("myuser",JSON.stringify(action.payload));
    },
  },
});

export const { login, logout, register } = authSlice.actions;
export default authSlice.reducer;
