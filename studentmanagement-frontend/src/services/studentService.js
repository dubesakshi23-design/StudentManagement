
import axios from "axios";

const API_URL = "http://localhost:8080/api/students";

// Get All Students with Search, Filter, Sorting and Pagination
export const getAllStudents = (params = {}) => {
    return axios.get(API_URL, {
        params: {
            page: 0,
            size: 5,
            sortBy: "id",
            direction: "asc",
            ...params
        }
    });
};

// Get Student By ID
export const getStudentById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

// Create Student
export const createStudent = (student) => {
    return axios.post(API_URL, student);
};

// Update Student
export const updateStudent = (id, student) => {
    return axios.put(`${API_URL}/${id}`, student);
};

// Delete Student
export const deleteStudent = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
