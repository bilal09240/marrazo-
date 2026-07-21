import React from 'react'
import Sidebar from './Sidebar'
import { useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import axios from "axios"

import { useEffect, useState } from "react"

import { ToastContainer, toast } from "react-toastify";

export default function Editcustomer() {
    const navigate = useNavigate()
    const { id } = useParams()
    console.log("id =", id)

    const [customer, setCustomer] = useState({

        first_name: "",
        last_name: "",
        email: "",
        phone_no: "",
        address: "",
        dob:""


    })


    const [image, setImage] = useState(null)
   


    const getCustomer = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/get-user/${id}`
            )
            console.log(response.data)
            if (response.data.success) {
                setCustomer({
                    first_name: response.data.data.first_name,
                    last_name: response.data.data.last_name,
                    email: response.data.data.email,
                    phone_no: response.data.data.phone_no,
                    address: response.data.data.address,
                    status: response.data.data.status,
                        dob: response.data.data.dob

                   
                })
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {

        getCustomer()

    }, [id])
    const handleChange = (e) => {

        let name = e.target.name

        let value = e.target.value


        setCustomer({

            first_name:
                name === "first_name"
                    ?
                    value
                    :
                    customer.first_name,


            last_name:
                name === "last_name"
                    ?
                    value
                    :
                    customer.last_name,


            email:
                name === "email"
                    ?
                    value
                    :
                    customer.email,


            phone_no:
                name === "phone_no"
                    ?
                    value
                    :
                    customer.phone_no,


            address:
                name === "address"
                    ?
                    value
                    :
                    customer.address,
                    dob:
    name === "dob"
        ? value
        : customer.dob,


            status:
                name === "status"
                    ?
                    value
                    :
                    customer.status


        })


    }
    const updateCustomer = async (e) => {
        e.preventDefault()
        try {
            const formData = new FormData()


            formData.append(
                "first_name",
                customer.first_name
            )

            formData.append(
                "last_name",
                customer.last_name
            )

            formData.append(
                "email",
                customer.email
            )
          

            formData.append( "phone_no",customer.phone_no)
formData.append("dob", customer.dob)
            formData.append( "address",customer.address )


            if (image) {

                formData.append(
                    "image",
                    image
                )

            }



            const response = await axios.put(

                `${process.env.REACT_APP_API_URL}/update-user/${id}`,

                formData

            )
            if (response.data.success) {

                toast.success(response.data.message)
                navigate(`/admin/dashboard/customers`)
            }
        }

        catch (error) {
            console.log(error)
        }
    }
    return (
        <div>
            <Sidebar />
            <ToastContainer position="bottom-right" />
            <main className="admin-main">
                <Header />
                <section className="admin-content">
                    <ol className="breadcrumb admin-breadcrumb">
                        <li>
                            <a onClick={() => navigate('/admin/dashboard')}>Dashboard</a>
                        </li>
                        <li>
                            <a onClick={() => navigate('/admin/dashboard/customers')}>Customer Manager</a>
                        </li>
                        <li className="active">Edit Customer</li>
                    </ol>
                    <div className="admin-card">
                        <h4 className="form-section-title" id="editCustomerTitle">
                            Edit Customer
                        </h4>
                        <form id="editCustomerForm" noValidate="" onSubmit={updateCustomer}>
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input
                                            id="customer_name"
                                            type="text"

                                            name="first_name"

                                            value={customer.first_name}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"

                                        />
                                        <div className="validation-message">
                                            Customer Name is required.
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>last Name</label>
                                        <input
                                            id="customer_name"
                                            type="text"

                                            name="last_name"

                                            value={customer.last_name}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">
                                            Last Name is required.
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            id="customer_email"
                                            type="email"

                                            name="email"

                                            value={customer.email}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">
                                            Email Address is required.
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Phone</label>
                                        <input
                                            id="customer_phone"
                                            type="text"

                                            name="phone_no"

                                            value={customer.phone_no}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">Phone is required.</div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Date of birth</label>
                                        <input
                                            id="customer_phone"
                                            type="date"
                                              name="dob"
                                            className="form-control admin-form-control"
                                            value={customer.dob ? customer.dob.split("T")[0] : ""}
                                            max={new Date().toISOString().split('T')[0]}
                                              onChange={handleChange}

                                            data-required=""
                                        />
                                        <div className="validation-message">DOB is required.</div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Image</label>
                                        <input
                                            id="customer_phone"
                                            type="file"
                                            className="form-control admin-form-control"
                                            data-required=""
                                            onChange={(e) => setImage(e.target.files[0])}
                                        />
                                        <div className="validation-message">image is required.</div>
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="form-group">
                                        <label>Address</label>
                                        <textarea
                                            id="customer_address"
                                            className="form-control"
                                            name="address"

                                            value={customer.address}

                                            onChange={handleChange}
                                            rows={4}
                                            data-required=""
                                            defaultValue={""}
                                        />
                                        <div className="validation-message">Address is required.</div>
                                    </div>
                                </div>
                            </div>
                             <button onClick={() => navigate('/admin/dashboard/customers')} className="btn admin-btn-primary">
                                Back to List
                            </button>
                            <button type="submit" className="btn admin-btn-primary" style={{marginLeft:"637px"}}>
                                <i className="fa fa-refresh" /> Update
                            </button>{" "}
                           
                        </form>
                    </div>
                </section>
            </main>

        </div>
    )
}
