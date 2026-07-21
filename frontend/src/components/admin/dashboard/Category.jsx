import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import axios from 'axios'
import Swal from 'sweetalert2'


export default function Category() {
    const navigate = useNavigate()
    const [user, setUser] = useState([])
    const [filters, setFilters] = useState({
        name: "",
        description: ""
    })
    const [resetKey, setResetKey] = useState(0)

    const handleSearch = async () => {
console.log("kkk",filters)
        try {

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/search-category`,
                filters
            )
            console.log("DDDDDD", response.data)
            setUser(response.data.data)
        } catch (error) {

            console.log(error.message)

        }

    }
    const handleReset = () => {
        setFilters({
            name: "",
            description: "",
          
            status: ""
        })
          dataApi()


    }
    const dataApi = async () => {
        const resonse = await axios.post(`${process.env.REACT_APP_API_URL}/get`)
        // console.log("response: ", resonse.data.data)
        setUser(resonse.data.data)
    }
   const handleDelete = async (category_id) => {

    try {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await axios.delete(
                    `${process.env.REACT_APP_API_URL}/delete-category/${category_id}`
                )
                if(res.data.success){
                    Swal.fire(
                        "Deleted!",
                        "Category has been removed.",
                        "success"
                    )
                   
                    dataApi()
                }else{

                    Swal.fire(
                        "Error!",
                        res.data.message,
                        "error"
                    )
                }
            }
        })
    } catch(error){
        console.log("error",error)
    }
}
 const handleStatus = async (data) => {
    const result = await Swal.fire({
        title: "Are you sure?",
        text: "You want to update this status?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, update it!",
        cancelButtonText: "Cancel"
    })
    if (!result.isConfirmed) {
        return
    }
    try {
        const res = await axios.put(
            `${process.env.REACT_APP_API_URL}/update-category/${data._id}`,
            {
                name: data.name,
                description: data.description,
                status: !data.status
            }
        )


        Swal.fire({
            title:"Updated!",
            text:"Status updated successfully",
            icon:"success"
        })


        dataApi()


    } catch(error){

        console.log(error)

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
                        <li className="active">Category Manager</li>
                    </ol>
                    <div className="admin-card">
                        <div className="section-title">
                            <h4>Category List</h4>
                            <a onClick={() => { navigate('/admin/dashboard/add-category') }} className="btn admin-btn-primary">
                                <i className="fa fa-plus" />
                                Add Category
                            </a>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px", padding: "12px 16px", background: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "6px" }}>

                            {/* Filters */}
                            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

                                    <input
                                         value={filters.name}
                                        placeholder="Search  Name"
                                        onChange={(e) => {

                                            setFilters({
                                                name: e.target.value,
                                                description: filters.description,

                                            })

                                        }}
                                    />
                                   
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
                            <div>
                                <button
                                    style={{ background: "#28a745", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                                    onClick={() => alert('Export UI only. Backend export can be connected later.')}
                                >
                                    <i className="fa fa-download" />
                                    Export
                                </button>
                            </div>

                        </div>
                        <div className="table-responsive">
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                                <thead>
                                    <tr style={{ background: "#f8f9fa" }}>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>S.No</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Image</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}> Name</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Description</th>
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Email</th> */}
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Phone Number</th> */}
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
                                                    {user.name}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                                                    {user.description}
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
                                                        onClick={() => navigate(`/admin/dashboard/edit-category/${user._id}`)}
                                                    >
                                                        <i className="fa fa-pencil"></i>
                                                    </button>
                                                    <button
                                                     onClick={()=>handleDelete(user._id)}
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
