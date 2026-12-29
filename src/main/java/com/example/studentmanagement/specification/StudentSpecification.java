
package com.example.studentmanagement.specification;

import org.springframework.data.jpa.domain.Specification;

import com.example.studentmanagement.entity.Student;

public class StudentSpecification {

    // Global Search: Name, Email, Course
    public static Specification<Student> search(String keyword) {

        return (root, query, criteriaBuilder) -> {

            if (keyword == null || keyword.isBlank()) {
                return criteriaBuilder.conjunction();
            }

            String searchValue = "%" + keyword.trim().toLowerCase() + "%";

            return criteriaBuilder.or(
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("name")),
                            searchValue
                    ),
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("email")),
                            searchValue
                    ),
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("course")),
                            searchValue
                    )
            );
        };
    }

    // Filter by Course
    public static Specification<Student> hasCourse(String course) {

        return (root, query, criteriaBuilder) -> {

            if (course == null || course.isBlank()) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.equal(
                    criteriaBuilder.lower(root.get("course")),
                    course.trim().toLowerCase()
            );
        };
    }

    // Minimum Age Filter
    public static Specification<Student> hasMinAge(Integer minAge) {

        return (root, query, criteriaBuilder) -> {

            if (minAge == null) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.greaterThanOrEqualTo(
                    root.get("age"), minAge
            );
        };
    }

    // Maximum Age Filter
    public static Specification<Student> hasMaxAge(Integer maxAge) {

        return (root, query, criteriaBuilder) -> {

            if (maxAge == null) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.lessThanOrEqualTo(
                    root.get("age"), maxAge
            );
        };
    }
}
