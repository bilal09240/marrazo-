import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import { useNavigate, useParams } from 'react-router-dom'
import axios from "axios"
import Header from './Header'
import { ToastContainer, toast } from "react-toastify";
export default function Addproduct() {

    const navigate = useNavigate()


    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [discount, setDiscount] = useState('')
    const [discount_amount, setDiscount_amount] = useState('')
    const [category_id, setCategory_id] = useState('')
    const [categorys, setCategorys] = useState([])

    const [status, setStatus] = useState('')

    const [image, setImage] = useState(null)
    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            
            const finalAmount = Number(price) - Number(discount);
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("discount", discount);
            formData.append("discount_amount", finalAmount);
            formData.append("category_id", category_id);

            formData.append("image", image);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/add-product`, formData);
            if (res.data.success) {
                toast.success(res.data.message);
                handleReset();
                setTimeout(() => {
                    navigate('/admin/dashboard/product')
                }, 2000);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error("Something went wrong.", error.message);
        }



        // navigate('/admin/dashboard/customers')
    }

    const handleReset = () => {
        setName('')
        setDescription('')
        setPrice('')
        setDiscount('')
        setDiscount_amount('')
        setCategory_id('')
    }
    const fetchCategory = async () => {
        const resonse = await axios.get(`${process.env.REACT_APP_API_URL}/category-list`)
        if(resonse.data.success){
        setCategorys(resonse.data.data)}
         else {
                console.log("error!!! : ", resonse.data.message)
            }

    }
    useEffect(() => {

        fetchCategory();
    }, [])
    return (
        <div>
            <Sidebar />
            <ToastContainer position="bottom-right" />
            <main className="admin-main">
                <Header />
                <section className="admin-content">
                    <ol className="breadcrumb admin-breadcrumb">
                        <li><a onClick={() => navigate('/admin/dashboard')}>Dashboard</a></li>
                        <li><a onClick={() => navigate('/admin/dashboard/product')}>Product Manager</a></li>
                        <li className="active">Add Product</li>
                    </ol>

                    <div className="admin-card">
                        <h4 className="form-section-title">Add Product</h4>

                        <form id="addCustomerForm" onSubmit={handleSubmit} onReset={handleReset}>
                            <div className="row">

                                {/* First Name */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label> Name</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter Product Name"
                                            value={name}
                                            required
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Last Name */}
                               

                                {/* Email */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Price</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="number"
                                            className="form-control admin-form-control"
                                            placeholder="Enter Product Price"
                                            value={price}
                                            required
                                            onChange={(e) => setPrice(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Discount</label>
                                        <input
                                            type="number"
                                            className="form-control admin-form-control"
                                            placeholder="Enter discount amount"
                                            max={price}
                                            min={0}
                                            value={discount}
                                            onChange={(e) => setDiscount(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>discounted Amount</label><span style={{ color: "red" }} > *</span>
                                        <input
                                            type="number"
                                            className="form-control admin-form-control"
                                            readOnly
                                            value={Number(price) - Number(discount)}
                                        />
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Category</label><span style={{ color: "red" }} > *</span>

                                        <select
                                            className="form-control admin-form-control"
                                            value={category_id}
                                            required
                                            onChange={(e) => setCategory_id(e.target.value)}
                                        >
                                            <option value="">Select Category</option>

                                            {categorys.map((value, index) => (
                                                <option key={index} value={value._id}>
                                                    {value.name}
                                                </option>
                                            ))}

                                        </select>

                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="form-group">
                                        <label>Profile Image</label>
                                        <input
                                            type="file"
                                            className="form-control admin-form-control"
                                            placeholder="Enter password"
                                            // value={file}
                                            onChange={(e) => setImage(e.target.files[0])}
                                        />
                                    </div>
                                </div>
 <div className="col-md-12">
                                    <div className="form-group">
                                        <label>Description</label><span style={{ color: "red" }} > *</span>
                                        <textarea
                                            type="text"
                                            className="form-control admin-form-control"
                                            placeholder="Enter Description"
                                            value={description}

                                            onChange={(e) => setDescription(e.target.value)}
                                        />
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
                            {/* Actions */}
                            <button type="submit" className="btn admin-btn-primary" style={{marginLeft:"637px"}}>
                                <i className="fa fa-save" /> Save Product
                            </button>{' '}
                           
                          
                        </form>
                    </div>
                </section>
            </main>
        </div>
    )
}