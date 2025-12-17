import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {

    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [deptId, setDeptId] = useState("");

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        const result = await axios.get(
            "http://localhost:8080/api/main/departments"
        );
        setDepartments(result.data);
    };

    const loadEmployees = async (id) => {
        const result = await axios.get(
            `http://localhost:8080/api/main/departments/${id}/employees`
        );
        setEmployees(result.data);
    };

    const deleteEmployee = async (id) => {
        await axios.delete(
            `http://localhost:8080/api/main/employee/${id}`
        );
        if (deptId) {
            loadEmployees(deptId);
        }
    };

    return (
        <div className='container'>
            <h2 className='text-center my-4'>Employees</h2>

            {/* Department Dropdown */}
            <select
                className='form-control mb-3'
                value={deptId}
                onChange={(e) => {
                    const selectedId = e.target.value;
                    setDeptId(selectedId);

                    if (selectedId) {
                        loadEmployees(selectedId);
                    } else {
                        setEmployees([]);
                    }
                }}
            >
                <option value="">-- Select Department --</option>
                {departments.map(d => (
                    <option key={d.id} value={d.id}>
                        {d.name}
                    </option>
                ))}
            </select>

            {/* 🔔 User guidance message */}
            {!deptId && (
                <div className="alert alert-info text-center">
                    Select a department to see the employees
                </div>
            )}

            {/* Employee Table */}
            {deptId && (
                <table className="table table-bordered shadow">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length > 0 ? (
                            employees.map((emp) => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.firstName}</td>
                                    <td>{emp.lastName}</td>
                                    <td>{emp.email}</td>
                                    <td>
                                        <Link
                                            className="btn btn-primary mx-2"
                                            to={`/viewEmployee/${emp.id}`}
                                        >
                                            View
                                        </Link>
                                        <Link
                                            className="btn btn-outline-primary mx-2"
                                            to={`/editEmployee/${emp.id}`}
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            className="btn btn-danger mx-2"
                                            onClick={() => deleteEmployee(emp.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No employees found in this department
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    )
}

