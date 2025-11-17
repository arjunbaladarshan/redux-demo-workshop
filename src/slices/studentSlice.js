import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  students: [
    { id: 1, name: "arjun" },
    { id: 2, name: "darshan" },
  ],
};

export const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      const tempStu = {
        id: nanoid(),
        name: action.payload,
      };
      state.students.push(tempStu);
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter(
        (stu) => stu.id !== action.payload
      );
    },
  },
});

export const { addStudent, removeStudent } = studentSlice.actions;
export default studentSlice.reducer;
