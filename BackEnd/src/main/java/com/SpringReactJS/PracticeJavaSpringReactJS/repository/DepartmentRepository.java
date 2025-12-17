package com.SpringReactJS.PracticeJavaSpringReactJS.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.SpringReactJS.PracticeJavaSpringReactJS.model.Department;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
}

