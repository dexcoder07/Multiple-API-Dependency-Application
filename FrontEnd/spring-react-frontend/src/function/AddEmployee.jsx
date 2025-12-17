import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function AddEmployee() {

    let navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        departmentId: ""
    });

    const [departments, setDepartments] = useState([]);

    const { firstName, lastName, email, departmentId } = employee;

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        const result = await axios.get("http://localhost:8080/api/main/departments");
        setDepartments(result.data);
    };

    const onInputChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value })
    }

    const onSubmit = async (e) => {
        e.preventDefault();
        await axios.post(
            `http://localhost:8080/api/main/departments/${departmentId}/employees`,
            {
                firstName,
                lastName,
                email
            }
        );
        navigate("/");
    }

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                    <h2 className='text-center m-4'>Register Employee</h2>

                    <form onSubmit={(e) => onSubmit(e)}>
                        <div className='mb-3'>
                            <label className='form-label'>First Name</label>
                            <input type="text" className='form-control'
                                name='firstName' value={firstName}
                                onChange={onInputChange} required />
                        </div>

                        <div className='mb-3'>
                            <label className='form-label'>Last Name</label>
                            <input type="text" className='form-control'
                                name='lastName' value={lastName}
                                onChange={onInputChange} required />
                        </div>

                        <div className='mb-3'>
                            <label className='form-label'>Email</label>
                            <input type="email" className='form-control'
                                name='email' value={email}
                                onChange={onInputChange} required />
                        </div>

                        <div className='mb-3'>
                            <label className='form-label'>Department</label>
                            <select className='form-control'
                                name='departmentId'
                                value={departmentId}
                                onChange={onInputChange}
                                required>
                                <option value="">-- Select Department --</option>
                                {departments.map(d => (
                                    <option key={d.id} value={d.id}>
                                        {d.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button type='submit' className='btn btn-outline-primary'>Submit</button>
                        <Link to="/" className='btn btn-outline-danger m-2'>Cancel</Link>
                    </form>
                </div>
            </div>
        </div>
    )
}

