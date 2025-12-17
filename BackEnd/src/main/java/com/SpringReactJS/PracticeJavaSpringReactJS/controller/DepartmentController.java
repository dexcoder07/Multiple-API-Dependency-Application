package com.SpringReactJS.PracticeJavaSpringReactJS.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.SpringReactJS.PracticeJavaSpringReactJS.model.Department;
import com.SpringReactJS.PracticeJavaSpringReactJS.repository.DepartmentRepository;

@CrossOrigin(origins = "http://localhost:3000/")
@RestController
@RequestMapping("/api/main/departments")
public class DepartmentController {

    @Autowired
    private DepartmentRepository deptRepo;

    @PostMapping
    public Department createDepartment(@RequestBody Department dept) {
        return deptRepo.save(dept);
    }

    @GetMapping
    public List<Department> getAllDepartments() {
        return deptRepo.findAll();
    }
}

