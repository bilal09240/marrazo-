import React from 'react'
import Sidebar from './Sidebar'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './Header'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'



export default function Contact() {
  console.log("Contact Component Render");

  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const [status, setStatus] = useState("")

  const [contact, setContact] = useState([])
  const getAll = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/allcontact`)
      console.log("ASDFGH", response.data)
      setContact(response.data.data)
    } catch (error) {
      console.log("error", error)
    }
  }
  const handleStatus = async (contact) => {
    console.log("handleStatus called");

    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: `Do you want to ${contact.status ? "Inactive" : "Active"} this contact?`,
        icon: "warning",
        showCancelButton: true
      });

      if (result.isConfirmed) {
        const res = await axios.put(
          `${process.env.REACT_APP_API_URL}/contact-status/${contact._id}`,
          {
            status: !contact.status
          }
        );

        console.log("Update API:", res.data);

        await getAll();   // <-- await lagao

        Swal.fire("Updated!", "Status updated successfully", "success");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleSearch = async () => {
    try {
      const datas = {
        name: name,
        email: email,
        status: status
      }
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/search-contact`, datas)
      setContact(response.data.data)
    } catch (error) {
      console.log(error.message)

    }
  }
  const handleReset = async () => {
    setName("")
    setEmail("")
    setStatus("")
    getAll();

  }
  useEffect(() => {
    getAll()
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
            <li className="active">Contact Us</li>
          </ol>
          <div className="admin-card">
            <div className="section-title">
              <h4>Contact-Us List</h4>
              {/* <a onClick={() => { navigate('/admin/dashboard/add-category') }} className="btn admin-btn-primary">
                                   <i className="fa fa-plus" />
                                   Add Category
                               </a> */}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px", padding: "12px 16px", background: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "6px" }}>

              {/* Filters */}
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

                  <input
                    type="text"
                    placeholder="Search Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Search Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="">All</option>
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
                    {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Image</th> */}
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}> Name</th>
                    {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Description</th> */}
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Email</th>
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500", whiteSpace: "nowrap" }}>Title</th>
                    {/* <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Address</th> */}
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Comment</th>
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Created</th>
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Status</th>
                    <th style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", fontWeight: "500" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* console.log("asdfghjkjhgfd") */}
                  {contact.map((item, index) => {
                    console.log("item",item.status)
                    if (item.status == false) {
                      console.log("hyyyyyyyyyyyyyyyyyyy")
                      
                    }
                    // const img = user?.image || "no-img.jpg"
                    return (
                      <tr
                        key={index}
                        //  onMouseEnter={e => e.currentTarget.style.background = "#f8f9fa"}
                        //  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                        style={{ transition: "background 0.15s" }}
                      >
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", textAlign: "center", color: "#6c757d" }}>
                          {index + 1}
                        </td>
                        {/* <td style={{ border: "1px solid #dee2e6", padding: "8px 12px" }}>
                                                       <img
                                                           src={`${process.env.REACT_APP_API_URL}/uploads/${img}`}
                                                           alt="user"
                                                           style={{ height: "92px", width: "92px", borderRadius: "10%", objectFit: "cover", display: "block" }}
                                                       />
                                                   </td> */}
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", fontWeight: "500", color: "#212529" }}>
                          {item.name}
                        </td>
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                          {item.email}
                        </td>
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                          {item.title}
                        </td>
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#212529" }}>
                          {item.comment}
                        </td>


                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px", color: "#6c757d", whiteSpace: "nowrap" }}>
                          {new Date(item.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </td>
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px" }}>
                          <label className="toggle-switch">
                            <input
                              type="checkbox"
                              checked={item.status === true}
                              onChange={() => handleStatus(item)}
                            // onChange={() => handleStatusToggle(user.id)}
                            />
                            <span className="slider-round"></span>
                          </label>
                        </td>
                        <td style={{ border: "1px solid #dee2e6", padding: "10px 12px" }}>
                          {/* <button
                            style={{ background: "#17a2b8", color: "#fff", border: "none", borderRadius: "4px", padding: "5px 9px", fontSize: "12px", cursor: "pointer", marginRight: "6px" }}
                            onClick={() => navigate(`/admin/dashboard/edit-category/${user._id}`)}
                          >
                            <i className="fa fa-pencil"></i>
                          </button> */}
                          {/* <button
                            onClick={() => handleDelete(user._id)}
                            style={{ background: "#dc3545", color: "#fff", border: "none", borderRadius: "4px", padding: "5px 9px", fontSize: "12px", cursor: "pointer" }}
                          >
                            <i className="fa fa-trash"></i>
                          </button> */}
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
