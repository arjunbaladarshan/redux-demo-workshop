import React from "react";
import { useSelector } from "react-redux";
import { useGetAllStudentsQuery } from "../apis/studentApi";

function ListFaculties() {
  const { data, error, isLoading } = useGetAllStudentsQuery();
  return (
    <div>
      <h3>List of faculties</h3>
      <ul>
        {data?.map((stu) => (
          <li>{stu.StudentName}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListFaculties;
