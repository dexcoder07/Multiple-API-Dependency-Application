import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function EditEmployee() {

    let navigate = useNavigate();
    const { id } = useParams();

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: ""
    });

    const { firstName, lastName, email } = employee;

    useEffect(() => {
        loadEmployee();
    }, [id]);

    const loadEmployee = async () => {
        const result = await axios.get(
            `http://localhost:8080/api/main/employee/${id}`
        );
        setEmployee(result.data);
    };

    const onInputChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        await axios.put(
            `http://localhost:8080/api/main/employee/${id}`,
            employee
        );
        navigate("/");
    };

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                    <h2 className='text-center m-4'>Edit Employee</h2>

                    <form onSubmit={onSubmit}>
                        <div className='mb-3'>
                            <label className='form-label'>First Name</label>
                            <input
                                type="text"
                                className='form-control'
                                name='firstName'
                                value={firstName}
                                onChange={onInputChange}
                                required
                            />
                        </div>

                        <div className='mb-3'>
                            <label className='form-label'>Last Name</label>
                            <input
                                type="text"
                                className='form-control'
                                name='lastName'
                                value={lastName}
                                onChange={onInputChange}
                                required
                            />
                        </div>

                        <div className='mb-3'>
                            <label className='form-label'>Email</label>
                            <input
                                type="email"
                                className='form-control'
                                name='email'
                                value={email}
                                onChange={onInputChange}
                                required
                            />
                        </div>

                        <button type='submit' className='btn btn-outline-primary'>
                            Update
                        </button>
                        <Link to="/" className='btn btn-outline-danger m-2'>
                            Cancel
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
}

