import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, removeStudent } from "../slices/studentSlice";

function ListStudent() {
  const students = useSelector((state) => state.students);
  const dispatch = useDispatch();
  const nameRef = useRef();

  return (
    <div>
      <input type="text" ref={nameRef} />
      <button
        onClick={() => {
          dispatch(addStudent(nameRef.current.value));
          nameRef.current.value = "";
          nameRef.current.focus();
        }}
      >
        Add
      </button>
      <h3>List of students</h3>
      <ul>
        {students.map((stu) => (
          <li>
            {stu.name}{" "}
            <button
              onClick={() => {
                dispatch(removeStudent(stu.id));
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListStudent;
