package com.SpringReactJS.PracticeJavaSpringReactJS.exception;

public class DepartmentNotFoundException extends RuntimeException {
    public DepartmentNotFoundException(Long id) {
        super("Could not found Department with id " + id);
    }
}

