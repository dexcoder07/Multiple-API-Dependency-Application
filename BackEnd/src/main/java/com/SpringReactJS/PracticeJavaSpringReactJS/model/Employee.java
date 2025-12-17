package com.SpringReactJS.PracticeJavaSpringReactJS.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "employee")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "email")
    private String email;

    // 🔥 PARENT–CHILD RELATION
    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;
}

