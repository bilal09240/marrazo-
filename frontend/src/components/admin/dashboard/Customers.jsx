import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import axios from 'axios'
import Swal from 'sweetalert2'


export default function Customers() {
    const navigate = useNavigate()
    const [user, setUser] = useState([])
    const [filters, setFilters] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNo: "",
        status: ""
    })
    const [resetKey, setResetKey] = useState(0)
    const handleSearch = async () => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/search`,
                filters
            )
            // console.log("DDDDDD", response.data)
            setUser(response.data.data)
        } catch (error) {
            console.log(error.message)
        }
    }
    const handleReset = () => {
        setFilters({
            firstName: "",
            lastName: "",
            email: "",
            phoneNo: "",
            status: ""
        })
        dataApi()


    }
    const dataApi = async () => {
        const resonse = await axios.post(`${process.env.REACT_APP_API_URL}/all-users`)
        // console.log("response: ", resonse.data.data)
        setUser(resonse.data.data)
    }
    const handleDelete = async (user_id) => {
        console.log("hhh", user_id)
        try {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, delete it!"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    const res = await axios.delete(`${process.env.REACT_APP_API_URL}/delete-user/${user_id}`)
                    // Perform deletion logic (e.g., fetch API)
                    Swal.fire("Deleted!", "Item has been removed.", "success");
                }
            });
            dataApi();

        } catch (error) {
            console.log("error", error)
        }
    }
   const handleStatus = async (data) => {

    const result = await Swal.fire({
        title: "Are you sure?",
        text: "Do you want to update the status?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Update",
        cancelButtonText: "Cancel"
    });

    if (result.isConfirmed) {
        try {
            await axios.put(
                `${process.env.REACT_APP_API_URL}/update-user/${data._id}`,
                {
                    first_name: data.first_name,
                    last_name: data.last_name,
                    email: data.email,
                    phone_no: data.phone_no,
                    address: data.address,
                    status: !data.status
                }
            );

            Swal.fire({
                title: "Updated!",
                text: "Status updated successfully.",
                icon: "success"
            });

            dataApi();

        } catch (error) {
            console.log(error);
        }
    }
}
    useEffect(() => {
        dataApi()
    }, [])
    return (
        <div>
            <Sidebar />
            <main className="admin-main">
                <Header />
                <section className="admin-content">
                    <ol className="breadcrumb admin-breadcrumb">
                        <li>
                            <a onClick={() => navigate('/admin/dashboard')}>Dashboard</a>
                        </li>
                        <li className="active">Customer Manager</li>
                    </ol>
                    <div className="admin-card">
                        <div className="section-title">
                            <h4>Customer List</h4>
                            <button
                                style={{ marginLeft: "500px", background: "#28a745", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                                onClick={() => alert('Export UI only. Backend export can be connected later.')}
                            >
                                <i className="fa fa-download" />
                                Export
                            </button>
                            <a onClick={() => { navigate('/admin/dashboard/add-customer') }} className="btn admin-btn-primary">
                                <i className="fa fa-plus" />
                                Add Customer
                            </a>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px", padding: "12px 16px", background: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "6px" }}>

                            {/* Filters */}
                            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

                                    <input
                                        placeholder="Search First Name"
                                         value={filters.firstName}
                                        onChange={(e) => {
                                            setFilters({
                                                firstName: e.target.value,
                                                lastName: filters.lastName,
                                                email: filters.email,
                                                phoneNo: filters.phoneNo,
                                                status: filters.status
                                            })

                                        }}
                                    />
                                    <input
                                        placeholder="Search Last Name"
                                         value={filters.lastName}
                                        onChange={(e) => {
                                            setFilters({
                                                firstName: filters.firstName,
                                                lastName: e.target.value,
                                                email: filters.email,
                                                phoneNo: filters.phoneNo,
                                                status: filters.status
                                            })

                                        }}
                                    />
                                    <input
                                        placeholder="Search Email"
                                         value={filters.email}
                                        onChange={(e) => {
                                            setFilters({
                                                firstName: filters.firstName,
                                                lastName: filters.lastName,
                                                email: e.target.value,
                                                phoneNo: filters.phoneNo,
                                                status: filters.status
                                            })

                                        }}
                                    />
                                    <input
                                        placeholder="Search Phone Number"
                                         value={filters.phoneNo}
                                        onChange={(e) => {
                                            setFilters({
                                                firstName: filters.firstName,
                                                lastName: filters.lastName,
                                                email: filters.email,
                                                phoneNo: e.target.value,
                                                status: filters.status
                                            })

                                        }}
                                    />


                                    <select
                                     value={filters.status}
                                        onChange={(e) => {

                                            setFilters({
                                                firstName: filters.firstName,
                                                lastName: filters.lastName,
                                                email: filters.email,
                                                phoneNo: filters.phoneNo,
                                                status: e.target.value
                                            })

                                        }}
                                    >
                                        <option value="">All Status</option>
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>

                                    </select>

                                </div>
                                {/* Search Button */}
                                <button
                                    style={{ background: "#17a2b8", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                                    onClick={handleSearch}
                                >
                                    <i className="fa fa-search" />
                                    Search
                                </button>
                                {/* Reset Button */}
                                <button
                                    style={{ background: "#6c757d", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                                    onClick={handleReset}
                                >
                                    <i className="fa fa-refresh" />
                                    Reset
                                </button>
                            </div>
                            {/* Export Button */}
                        </div>
                        <div className="table-responsive">
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                                <thead>
                                    <tr style={{ background: "#f8f9fa" }}>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>S.No</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Image</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>First Name</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Last Name</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Email</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Phone Number</th>
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Address</th> */}
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Role</th> */}
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Created</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Status</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {user.map((user, index) => {
                                        const img = user?.image || "no-img.jpg"
                                        return (
                                            <tr
                                                key={index}
                                                onMouseEnter={e => e.currentTarget.style.background = "#f8f9fa"}
                                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                                                style={{ transition: "background 0.15s" }}
                                            >
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", textAlign: "center", color: "#6c757d" }}>
                                                    {index + 1}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "8px 12px" }}>
                                                    <img
                                                        src={`${process.env.REACT_APP_API_URL}/uploads/${img}`}
                                                        alt="user"
                                                        style={{ height: "92px", width: "92px", borderRadius: "10%", objectFit: "cover", display: "block" }}
                                                    />
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", fontWeight: "500", color: "#212529" }}>
                                                    {user.first_name}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                                                    {user.last_name}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d" }}>
                                                    {user.email}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", whiteSpace: "nowrap" }}>
                                                    {user.phone_no}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", whiteSpace: "nowrap" }}>
                                                    {new Date(user.createdAt).toLocaleDateString('en-GB', {
                                                        day: '2-digit',
                                                        month: 'long',
                                                        year: 'numeric'
                                                    })}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px" }}>
                                                    <label className="toggle-switch">
                                                        <input
                                                            type="checkbox"
                                                            checked={user.status === true}

                                                            onChange={() => handleStatus(user)}
                                                        // onChange={() => handleStatusToggle(user.id)}
                                                        />
                                                        <span className="slider-round"></span>
                                                    </label>
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px" }}>
                                                    <button
                                                        style={{ background: "#17a2b8", color: "#fff", border: "none", borderRadius: "4px", padding: "5px 9px", fontSize: "12px", cursor: "pointer", marginRight: "6px" }}
                                                        onClick={() => navigate(`/admin/dashboard/edit-customer/${user._id}`)}
                                                    >
                                                        <i className="fa fa-pencil"></i>
                                                    </button>
                                                    <button
                                                        onClick={() => { handleDelete(user._id) }}
                                                        style={{ background: "#dc3545", color: "#fff", border: "none", borderRadius: "4px", padding: "5px 9px", fontSize: "12px", cursor: "pointer" }}
                                                    >

                                                        <i className="fa fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                        <div className="pagination-wrap">
                            <div id="paginationInfo" className="text-muted" />
                            <ul id="customerPagination" className="pagination pagination-sm" />
                        </div>
                    </div>
                </section>
            </main>

        </div >
    )
}
