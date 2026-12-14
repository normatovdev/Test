import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../api";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}`);
  }

  const users = await response.json();

  const myResponse = await fetch(API_URL);
  const myUsers = myResponse.ok ? await myResponse.json() : [];

  const registered = myUsers.map((user) => ({
    ...user,
    id: users.length + Number(user.id),
  }));

  return [...users, ...registered];
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;
