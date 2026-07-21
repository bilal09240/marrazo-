import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import axios from 'axios'
import Swal from 'sweetalert2'


export default function Product() {
    const navigate = useNavigate()
    const [products, setProducts] = useState([])
    const [categorys, setCategorys] = useState([])
    const [category_id, setCategory_id] = useState("")
    // console.log("category_id", category_id)
    const [filters, setFilters] = useState({
        name: "",
        category: "",
        status: ""
    })
    const [resetKey, setResetKey] = useState(0)
    const handleSearch = async () => {
        try {
            console.log("pppp",filters);
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/search-product`,
                filters
            )
            setProducts(response.data.data)
        } catch (error) {
            console.log(error.message)
        }
    }
    const handleReset = () => {
        setFilters({
            name:"",
            category:"",
            status:""
        })
        dataApi()
    }
    const dataApi = async () => {
        const resonse = await axios.get(`${process.env.REACT_APP_API_URL}/get`)
        setProducts(resonse.data.data)
    }
    const fetchCategory = async () => {
        const resonse = await axios.get(`${process.env.REACT_APP_API_URL}/category-list`)
        setCategorys(resonse.data.data)
    }
    const handleDelete = async (product_id) => {
        try {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, delete it!",
                cancelButtonText: "Cancel"
            });
            if (result.isConfirmed) {
                await axios.delete(
                    `${process.env.REACT_APP_API_URL}/delete/${product_id}`
                );
                Swal.fire({
                    title: "Deleted!",
                    text: "Product has been removed.",
                    icon: "success"
                });
                dataApi();
            }
        } catch (error) {
            console.log("error", error);
            Swal.fire({
                title: "Error!",
                text: "Delete failed",
                icon: "error"
            });
        }
    }
    const handleStatus = async (product) => {
        try {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: `Do you want to ${product.status ? "inactive" : "Active"} this product?`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, Update",
                cancelButtonText: "Cancel"
            });
            if (result.isConfirmed) {
    const res = await axios.put( `${process.env.REACT_APP_API_URL}/status/${product._id}`,{status: !product.status});
                Swal.fire({
                    title: "Updated!",
                    text: "Status updated successfully",
                    icon: "success"
                });
                dataApi();
            }

        } catch (error) {
            console.log(error);
            Swal.fire({
                title: "Error!",
                text: "Status update failed",
                icon: "error"
            });

        }

    }
    useEffect(() => {
        dataApi()
        fetchCategory();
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
                        <li className="active">Product Manager</li>
                    </ol>
                    <div className="admin-card">
                        <div className="section-title">
                            <h4>Product List</h4>
                            <button
                                style={{ marginLeft: "500px", background: "#28a745", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                                onClick={() => alert('Export UI only. Backend export can be connected later.')}
                            >
                                <i className="fa fa-download" />
                                Export
                            </button>
                            <a onClick={() => { navigate('/admin/dashboard/add-product') }} className="btn admin-btn-primary">
                                <i className="fa fa-plus" />
                                Add Product
                            </a>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px", padding: "12px 16px", background: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "6px" }}>

                            {/* Filters */}
                            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

                                    <input
                                        placeholder="Search  Name"
                                        value={filters.name}
                                        onChange={(e) => {
                                            setFilters({
                                                name: e.target.value,
                                                category: filters.category,
                                                status: filters.status
                                            })

                                        }}
                                    />
                                 <select
    value={filters.category}
    onChange={(e) => {
        setFilters({
            name: filters.name,
            category: e.target.value,
            status: filters.status
        });
    }}
>
    <option value="">All Category</option>

    {categorys.map((item) => (
        <option key={item._id} value={item._id}>
            {item.name}
        </option>
    ))}
</select>

                                    {/* <select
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

                                    </select> */}
                                    {/* <select 
                                    onChange={(e)=>{setCategory_id(e.target.value)}}
                                    >
                                        <option value="">categorys</option>
                                        {categorys.map((value, index) => (
                                            <option key={index} value={value._id}>
                                                {value.name}
                                            </option>
                                        ))}
                                    </select> */}
                                    <select
                                     value={filters.status}
                                        onChange={(e) => {
                                            setFilters({
                                                name: filters.name,
                                                category: filters.category,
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
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}> Name</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Price</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Discount</th>
                                                                                <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Discount Amount</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Category</th>
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Address</th> */}
                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Role</th> */}
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Created</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Status</th>
                                        <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products && products.map((user, index) => {
                                        const img = user?.image || "no-img.jpg"
                                        // return false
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
                                                    <span>₹{Number(user.price).toLocaleString("en-IN")}</span>
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                                                     ₹{Number(user.discount).toLocaleString("en-IN")}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                                                      ₹{Number(user.discount_amount).toLocaleString("en-IN")}
                                                </td>
                                                <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d" }}>
                                                    {user.category_id?.name}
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
                                                        onClick={() => navigate(`/admin/dashboard/edit-product/${user._id}`)}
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
