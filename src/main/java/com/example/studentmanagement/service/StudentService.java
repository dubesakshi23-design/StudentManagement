
package com.example.studentmanagement.service;

import org.springframework.data.domain.Page;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;

public interface StudentService {

    StudentResponse createStudent(StudentRequest request);

    Page<StudentResponse> getAllStudents(
            String search,
            String course,
            Integer minAge,
            Integer maxAge,
            int page,
            int size,
            String sortBy,
            String direction
    );

    StudentResponse getStudentById(Long id);

    StudentResponse updateStudent(Long id, StudentRequest request);

    void deleteStudent(Long id);

}
