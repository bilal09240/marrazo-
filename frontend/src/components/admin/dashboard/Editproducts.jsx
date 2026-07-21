import React from 'react'
import Sidebar from './Sidebar'
import { useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import axios from "axios"

import { useEffect, useState } from "react"

import { ToastContainer, toast } from "react-toastify";

export default function Editproduct() {
    const navigate = useNavigate()
    const { id } = useParams()
    console.log("id =", id)

    const [product, setProduct] = useState({

        name: "",
        description: "",
        price: "",
        discount: "",
        category_id: ""
    })
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [discount, setDiscount] = useState("")
    const [image, setImage] = useState(null)

    const [status, setStatus] = useState("")

    const [category_id, setCategory_id] = useState("")
    const [categorys, setCategorys] = useState([])


    const getProduct = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/getone-product/${id}`
            )
            console.log(response.data)
            if (response.data.success) {
                setProduct({
                    name: response.data.data.name,
                    description: response.data.data.description,
                    price: response.data.data.price,
                    discount: response.data.data.discount,
                    category_id: response.data.data.category_id._id,
                    // status:response.data.data.status
                })
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    const fetchCategory = async () => {
        const resonse = await axios.get(`${process.env.REACT_APP_API_URL}/category-list`)
        if (resonse.data.success) {
            setCategorys(resonse.data.data)
        }
        else {
            console.log("error!!! : ", resonse.data.message)
        }
    }
    //   useEffect(() => {

    //         fetchCategory();
    //     }, [])
    useEffect(() => {
        getProduct()
        fetchCategory()
    }, [id])
    const handleChange = (e) => {

        let name = e.target.name
        let value = e.target.value
        setProduct({
            name:
                name === "name"
                    ?
                    value
                    :
                    product.name,

            description:
                name === "description"
                    ?
                    value
                    :
                    product.description,

            price:
                name === "price"
                    ?
                    value
                    :
                    product.price,

            discount:
                name === "discount"
                    ?
                    value
                    :
                    product.discount,

            category_id:
                name === "category_id"
                    ?
                    value
                    :
                    product.category_id,

            status:
                name === "status"
                    ?
                    value
                    :
                    product.status
        })
    }
    const updateProduct = async (e) => {
        e.preventDefault()
        try {
            const finalAmount = Number(product.price) - Number(product.discount);
            const formData = new FormData()
            formData.append("name", product.name)
            formData.append("description", product.description)
            formData.append("price", product.price)
            formData.append("discount", product.discount)
            formData.append("category_id", product.category_id)
            formData.append("discount_amount", finalAmount);

            if (image) {
                formData.append("image", image)
            }
            const response = await axios.put(`${process.env.REACT_APP_API_URL}/update-product/${id}`, formData)
            if (response.data.success) {
                toast.success(response.data.message)
                navigate(`/admin/dashboard/product`)
            } else {
                toast.error(response.data.message);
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
                            <a onClick={() => navigate('/admin/dashboard/product')}>Product Manager</a>
                        </li>
                        <li className="active">Edit Product</li>
                    </ol>
                    <div className="admin-card">
                        <h4 className="form-section-title" id="editCustomerTitle">
                            Edit Product
                        </h4>
                        <form id="editCustomerForm" noValidate="" onSubmit={updateProduct}>
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label> Name</label>
                                        <input
                                            id="customer_name"
                                            type="text"
                                            name="name"
                                            value={product.name}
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
                                        <label>Price</label>
                                        <input
                                            id="customer_email"
                                            type="Price"

                                            name="price"

                                            value={product.price}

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
                                        <label>Discount</label>
                                        <input
                                            id="customer_phone"
                                            type="number"

                                            name="discount"
                                            max={product.price}
                                            min={0}
                                            value={product.discount}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">Phone is required.</div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>discounted Amount</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="number"
                                            className="form-control admin-form-control"
                                            readOnly
                                            value={Number(product.price) - Number(product.discount)}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Category</label>
                                        <select
                                            name="category_id"
                                            value={product.category_id}
                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                        >
                                            <option value="">Select Category</option>

                                            {categorys.map((value, index) => (
                                                <option key={index} value={value._id}>
                                                    {value.name}
                                                </option>
                                            ))}

                                        </select>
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
                                        <label>Description</label>
                                        <textarea
                                            id="customer_name"
                                            type="text"

                                            name="description"

                                            value={product.description}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">
                                            Description is required.
                                        </div>
                                    </div>
                                </div>
                         </div>
                             <button
                                type="button"
                                className="btn admin-btn-primary"
                                onClick={() => navigate('/admin/dashboard/product')}
                            >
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
