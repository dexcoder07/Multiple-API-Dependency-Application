package com.SpringReactJS.PracticeJavaSpringReactJS.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.SpringReactJS.PracticeJavaSpringReactJS.exception.EmployeeNotFoundException;
import com.SpringReactJS.PracticeJavaSpringReactJS.exception.DepartmentNotFoundException;
import com.SpringReactJS.PracticeJavaSpringReactJS.model.Department;
import com.SpringReactJS.PracticeJavaSpringReactJS.model.Employee;
import com.SpringReactJS.PracticeJavaSpringReactJS.repository.DepartmentRepository;
import com.SpringReactJS.PracticeJavaSpringReactJS.repository.EmployeeRepository;

@CrossOrigin(origins = "http://localhost:3000/")
@RestController
@RequestMapping("/api/main")
public class EmployeeController {

    @Autowired
    private EmployeeRepository empRepo;

    @Autowired
    private DepartmentRepository deptRepo;

    // ---------------- EXISTING APIs ----------------

    @PostMapping("/employee")
    public Employee newEmployee(@RequestBody Employee newEmployee) {
        return empRepo.save(newEmployee);
    }

    @GetMapping("/employee")
    public List<Employee> getAllEmployee() {
        return empRepo.findAll();
    }

    @GetMapping("/employee/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return empRepo.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException(id));
    }

    @PutMapping("/employee/{id}")
    public Employee updateEmployee(@RequestBody Employee newEmp, @PathVariable Long id) {
        return empRepo.findById(id).map(emp -> {
            emp.setFirstName(newEmp.getFirstName());
            emp.setLastName(newEmp.getLastName());
            emp.setEmail(newEmp.getEmail());
            return empRepo.save(emp);
        }).orElseThrow(() -> new EmployeeNotFoundException(id));
    }

    @DeleteMapping("/employee/{id}")
    public String deleteEmployee(@PathVariable Long id) {
        if (!empRepo.existsById(id)) {
            throw new EmployeeNotFoundException(id);
        }
        empRepo.deleteById(id);
        return "User with id " + id + " has been deleted success";
    }

    // ---------------- PARENT–CHILD APIs ----------------

    @GetMapping("/departments/{deptId}/employees")
    public List<Employee> getEmployeesByDepartment(@PathVariable Long deptId) {
        return empRepo.findByDepartmentId(deptId);
    }

    @PostMapping("/departments/{deptId}/employees")
    public Employee createEmployeeUnderDepartment(
            @PathVariable Long deptId,
            @RequestBody Employee employee) {

        Department department = deptRepo.findById(deptId)
                .orElseThrow(() -> new DepartmentNotFoundException(deptId));

        employee.setDepartment(department);
        return empRepo.save(employee);
    }
}

