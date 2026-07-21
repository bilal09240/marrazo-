import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header';
import Footer from '../Footer';
import Infobox from './Infobox';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';

export default function Checkout() {
    const navigate = useNavigate();

   const [form, setForm] = useState({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: ""

    });
    const handleChange = async(e) => {
       

    setForm({...form, [e.target.name]: e.target.value});
};
const getProfile = async () => {

    try {

        const token = localStorage.getItem("token");

        console.log("Token:", token);

        const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/my-profile`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("Response:", response.data);

        if (response.data.success) {

            const user = response.data.data;

            console.log("User:", user);

            setForm({
                fullName: `${user.first_name || ""} ${user.last_name || ""}`.trim(),
                phone: user.phone_no || "",
                addressLine: user.address || "",
                city: user.city || "",
                state: user.state || "",
                pincode: user.pincode || ""
            });

        }

    } catch (error) {

        console.log(error.response);

    }

};
useEffect(() => {

    getProfile();

}, []);
const placeOrder = async (e) => {
    e.preventDefault();

    // Confirmation Popup
    const result = await Swal.fire({
        title: "Place Order?",
        text: "Are you sure you want to place this order?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Place Order",
        cancelButtonText: "Cancel"
    });

    // Agar user Cancel kare to function yahin ruk jayega
    if (!result.isConfirmed) {
        return;
    }

    try {

        const token = localStorage.getItem("token");

        const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/place-order`,
            form,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.data.success) {

            await Swal.fire({
                icon: "success",
                title: "Order Placed Successfully",
                text: response.data.message,
                confirmButtonText: "OK"
            });

            navigate("/my-orders");

        } else {

            Swal.fire({
                icon: "error",
                title: "Failed",
                text: response.data.message
            });

        }

    } catch (error) {

        Swal.fire({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || "Something went wrong"
        });

    }
};
   


    

   

   
        return (
            <>
               
          
        
    

   
        <div>
            <ToastContainer position="top-right" autoClose={3000} />
            <Header />

            <div className="breadcrumb" style={{ backgroundColor: "#f5f7fa", padding: "12px 0", marginBottom: "0" }}>
                <div className="container">
                    <ul className="list-inline list-unstyled" style={{ margin: 0, fontSize: "13px" }}>
                        <li><a href="/">Home</a></li>
                        <li><a href="/cart">Cart</a></li>
                        <li className="active" style={{ color: "#212121", fontWeight: "600" }}>Checkout</li>
                    </ul>
                </div>
            </div>

            <div className="body-content" style={{ padding: "40px 0", backgroundColor: "#fff" }}>
                <div className="container">
                    <div className="row">

                        {/* LEFT COLUMN: Shipping & Payment */}
                        <div className="col-md-8">
                            {/* Shipping Form */}
                            <form  onSubmit={placeOrder}>
                            <div style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "25px", marginBottom: "30px" }}>
                                <h3 style={{ borderBottom: "1px solid #eee", paddingBottom: "10px", marginTop: 0 }}>1. Shipping Address</h3>
                                <div className="row" style={{ marginTop: "20px" }}>

                                    <div className="col-md-6 form-group">
                                        <label>Full Name <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            className="form-control text-input"
                                            required
                                            value={form.fullName}
                                            onChange={handleChange}
                                            // style={errors.fullName ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.fullName && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.fullName}</span>} */}
                                    </div>
                                    <div className="col-md-6 form-group">
                                        <label>Phone Number <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="phone"
                                            className="form-control text-input"
                                            required
                                            value={form.phone}
                                            onChange={handleChange}
                                            // style={errors.phone ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.phone && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.phone}</span>} */}
                                    </div>
                                    <div className="col-md-12 form-group">
                                        <label>Full Address (House No, Building, Street) <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="addressLine"
                                            className="form-control text-input"
                                            required
                                            value={form.addressLine}
                                            onChange={handleChange}
                                            // style={errors.addressLine ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.addressLine && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.addressLine}</span>} */}
                                    </div>
                                    <div className="col-md-4 form-group">
                                        <label>City <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="city"
                                            className="form-control text-input"
                                            required
                                            value={form.city}
                                            onChange={handleChange}
                                            // style={errors.city ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.city && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.city}</span>} */}
                                    </div>
                                    <div className="col-md-4 form-group">
                                        <label>State <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="state"
                                            className="form-control text-input"
                                            required
                                            value={form.state}
                                            onChange={handleChange}
                                            // style={errors.state ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.state && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.state}</span>} */}
                                    </div>
                                    <div className="col-md-4 form-group">
                                        <label>Pincode <span style={{ color: 'red' }} >*</span></label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            className="form-control text-input"
                                            required
                                            value={form.pincode}
                                            onChange={handleChange}
                                            // style={errors.pincode ? { border: "1px solid red" } : {}}
                                        />
                                        {/* {errors.pincode && <span style={{ color: "red", fontSize: "12px", marginTop: "4px", display: "block" }}>{errors.pincode}</span>} */}
                                    </div>
                                </div>
                            </div>
                            <button>
Place Order
</button>
                            </form>

                           
                        </div>

                       
                       

                    </div>
                </div>
            </div>

            <Infobox />
            <Footer />
        </div>
          </>
    );
}