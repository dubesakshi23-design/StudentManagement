
package com.example.studentmanagement.service.impl;

import java.util.List;
import java.util.Set;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import org.springframework.data.jpa.domain.Specification;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import lombok.RequiredArgsConstructor;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.service.StudentService;
import com.example.studentmanagement.specification.StudentSpecification;

@Service
@RequiredArgsConstructor
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    // Create Student
    @Override
    public StudentResponse createStudent(StudentRequest request) {

        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Email already exists");
        }

        Student student = new Student();

        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(request.getCourse());
        student.setAge(request.getAge());
        student.setPhone(request.getPhone());

        Student savedStudent = studentRepository.save(student);

        return mapToResponse(savedStudent);
    }

    // Get All Students with Search, Filter, Sorting and Pagination
    @Override
    @Transactional(readOnly = true)
    public Page<StudentResponse> getAllStudents(
            String search,
            String course,
            Integer minAge,
            Integer maxAge,
            int page,
            int size,
            String sortBy,
            String direction) {

        // Validate pagination
        if (page < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Page number cannot be negative");
        }

        if (size < 1 || size > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Page size must be between 1 and 100");
        }

        // Validate age range
        if (minAge != null && minAge < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum age must be greater than zero");
        }

        if (maxAge != null && maxAge < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Maximum age must be greater than zero");
        }

        if (minAge != null && maxAge != null && minAge > maxAge) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum age cannot be greater than maximum age");
        }

        // Allow only valid sorting fields
        Set<String> allowedSortFields = Set.of(
                "id", "name", "email", "course", "age"
        );

        if (sortBy == null || !allowedSortFields.contains(sortBy)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid sort field");
        }

        // Validate sorting direction
        Sort.Direction sortDirection;

        try {
            sortDirection = Sort.Direction.fromString(direction);
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Direction must be asc or desc");
        }

        // Create sorting and pagination
        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(sortDirection, sortBy)
        );

        // Combine dynamic specifications
        Specification<Student> specification =
                StudentSpecification.search(search)
                .and(StudentSpecification.hasCourse(course))
                .and(StudentSpecification.hasMinAge(minAge))
                .and(StudentSpecification.hasMaxAge(maxAge));

        // Fetch filtered and paginated records from database
        Page<Student> studentPage =
                studentRepository.findAll(specification, pageable);

        // Convert Page<Student> into Page<StudentResponse>
        return studentPage.map(this::mapToResponse);
    }

    // Get Student By ID
    @Override
    @Transactional(readOnly = true)
    public StudentResponse getStudentById(Long id) {

        Student student = findStudent(id);

        return mapToResponse(student);
    }

    // Update Student
    @Override
    public StudentResponse updateStudent(
            Long id, StudentRequest request) {

        Student student = findStudent(id);

        if (studentRepository.existsByEmailAndIdNot(
                request.getEmail(), id)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Email already exists");
        }

        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(request.getCourse());
        student.setAge(request.getAge());
        student.setPhone(request.getPhone());

        Student updatedStudent = studentRepository.save(student);

        return mapToResponse(updatedStudent);
    }

    // Delete Student
    @Override
    public void deleteStudent(Long id) {

        Student student = findStudent(id);

        studentRepository.delete(student);
    }

    // Find Student
    private Student findStudent(Long id) {

        return studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found with ID: " + id));
    }

    // Entity to DTO Mapping
    private StudentResponse mapToResponse(Student student) {

        return new StudentResponse(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getCourse(),
                student.getAge(),
                student.getPhone()
        );
    }
}
