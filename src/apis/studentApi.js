import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const studentApi = createApi({
  reducerPath: "studentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://62d6c51451e6e8f06f12bd5d.mockapi.io/",
  }),
  endpoints: (builder) => ({
    getAllStudents: builder.query({
      query: () => "/students",
    }),
  }),
});

export const { useGetAllStudentsQuery } = studentApi;
