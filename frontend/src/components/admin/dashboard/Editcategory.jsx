import React from 'react'
import Sidebar from './Sidebar'
import { useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import axios from "axios"

import { useEffect, useState } from "react"
import { ToastContainer, toast } from "react-toastify";
export default function Editcategory() {
    const navigate = useNavigate()
    const { id } = useParams()
    console.log("id =", id)

    const [category, setCategory] = useState({
        name: "",
        description: "",
      
    })

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
  
 
    const [image, setImage] = useState(null)
 
    const getCategory = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/getone/${id}`
            )
            console.log(response.data)
            if (response.data.success) {
                setCategory({
                    name: response.data.data.name,
                    description: response.data.data.description,
                   
                })
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {

        getCategory()

    }, [id])
    const handleChange = (e) => {
        let name = e.target.name
        let value = e.target.value
        setCategory({
            name:
                name === "name"
                    ?
                    value
                    :
                    category.name,
            description:
                name === "description"
                    ?
                    value
                    :
                    category.description,
        })
    }
    const updateCategory = async (e) => {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append("name",category.name)
            formData.append("description",category.description )
            if (image) {
                formData.append("image",image)
            }
            const response = await axios.put(
                `${process.env.REACT_APP_API_URL}/update-category/${id}`,
                formData
            )
           if (response.data.success) {
    toast.success(response.data.message);

    setTimeout(() => {
        navigate('/admin/dashboard/category');
    }, 1500);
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
                            <a onClick={() => navigate('/admin/dashboard/category')}>Customer Manager</a>
                        </li>
                        <li className="active">Edit Category</li>
                    </ol>
                    <div className="admin-card">
                        <h4 className="form-section-title" id="editCustomerTitle">
                            Edit Category
                        </h4>
                        <form id="editCustomerForm" noValidate="" onSubmit={updateCategory} >
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label> Name</label>
                                        <input
                                            id="customer_name"
                                            type="text"

                                            name="name"

                                            value={category.name}

                                            onChange={handleChange}
                                            className="form-control admin-form-control"

                                        />
                                        <div className="validation-message">
                                             Name is required.
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label>description</label>
                                        <input
                                            id="customer_name"
                                            type="text"
                                            name="description"
                                            value={category.description}
                                            onChange={handleChange}
                                            className="form-control admin-form-control"
                                            data-required=""
                                        />
                                        <div className="validation-message">
                                            description is required.
                                        </div>
                                    </div>
                                </div>
                               
                                <div className="col-md-6">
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

                                
                            </div>
                               <button onClick={() => navigate('/admin/dashboard/category')} className="btn admin-btn-primary">
                                Back to List
                            </button>
                            <button 
                            
                             type="submit" className="btn admin-btn-primary" style={{marginLeft:"637px"}}>
                                <i className="fa fa-refresh" /> Update
                            </button>{" "}
                         
                        </form>
                    </div>
                </section>
            </main>

        </div>
    )
}
