import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

export default function Orders() {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    const [filters, setFilters] = useState({
        name: "",
        status: ""
    });

    // ===========================
    // Get All Orders
    // ===========================

    const getOrders = async () => {

        try {

            const token = localStorage.getItem("admin_token");

            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/all-orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setOrders(response.data.data);
                console.log("www", response.data.data)

            }

        } catch (error) {

            console.log(error);

        }

    };



    // ===========================
    // Search Orders
    // ===========================

    const handleSearch = async () => {

        try {

            const token = localStorage.getItem("admin_token");

            const response = await axios.post(

                `${process.env.REACT_APP_API_URL}/search-orders`,

                filters,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            if (response.data.success) {

                setOrders(response.data.data);

            }

        } catch (error) {

            console.log(error);

        }

    };

    const handleReset = () => {

        setFilters({

            name: "",

            status: ""

        });

        getOrders();

    };



    // ===========================
    // Update Status
    // ===========================

    const updateStatus = async (order) => {

        try {

            const result = await Swal.fire({

                title: "Update Order Status?",

                text: `Change status to ${order.order_status}?`,

                icon: "question",

                showCancelButton: true,

                confirmButtonText: "Yes"

            });

            if (!result.isConfirmed) return;

            const token = localStorage.getItem("admin_token");

            const response = await axios.put(

                `${process.env.REACT_APP_API_URL}/update-order-status`,

                {

                    order_id: order._id,

                    order_status: order.order_status

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            if (response.data.success) {

                Swal.fire({

                    icon: "success",

                    title: "Updated",

                    text: response.data.message

                });

                getOrders();

            }

        } catch (error) {

            Swal.fire({

                icon: "error",

                title: "Error",

                text: "Status Update Failed"

            });

        }

    };

    // const viewOrder = (order) => {

    //     let products = "";

    //     order.items.forEach((item) => {

    //         products += `
    //         <tr>
    //             <td>${item.product_id?.name}</td>
    //             <td>${item.quantity}</td>
    // <td>₹${item.product_id?.discount_amount}</td>        </tr>
    //         `;

    //     });

    //     Swal.fire({

    //         title: `<strong>Order Details</strong>`,

    //         width: 800,

    //         html: `

    //         <div style="text-align:left">

    //         <h4>Customer Details</h4>

    //         <p><b>Name :</b> ${order.user_id?.first_name} ${order.user_id?.last_name}</p>

    //         <p><b>Email :</b> ${order.user_id?.email}</p>

    //         <p><b>Phone :</b> ${order.user_id?.phone_no}</p>

    //         <hr/>

    //         <h4>Shipping Address</h4>

    //         <p>${order.shipping_address.fullName}</p>

    //         <p>${order.shipping_address.phone}</p>

    //         <p>${order.shipping_address.addressLine}</p>

    //         <p>${order.shipping_address.city},
    //         ${order.shipping_address.state}
    //         -
    //         ${order.shipping_address.pincode}</p>

    //         <hr/>

    //         <h4>Products</h4>

    //         <table
    //         style="width:100%;border-collapse:collapse"
    //         border="1"
    //         cellpadding="8"
    //         >

    //         <tr>

    //         <th>Product</th>

    //         <th>Qty</th>

    //         <th>Price</th>

    //         </tr>

    //         ${products}

    //         </table>

    //         <br/>

    //        <h3>
    // Final Amount :
    // ₹${order.items.reduce(
    //     (total, item) =>
    //         total + (item.product_id.discount_amount * item.quantity),
    //     0
    // )}
    // </h3>

    //         <h4>

    //         Status :
    //         ${order.order_status}

    //         </h4>

    //         </div>

    //         `,

    //         confirmButtonText: "Close"

    //     });

    // };

    useEffect(() => {

        getOrders();

    }, []);
    return (
        <div>
            <Sidebar />

            <main className="admin-main">

                <Header />

                <section className="admin-content">

                    <ol className="breadcrumb admin-breadcrumb">

                        <li>
                            <a onClick={() => navigate("/admin/dashboard")}>
                                Dashboard
                            </a>
                        </li>

                        <li className="active">
                            Order Manager
                        </li>

                    </ol>

                    <div className="admin-card">

                        <div className="section-title">

                            <h4>Order Manager</h4>

                        </div>



                        {/* Search */}

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "wrap",
                                marginBottom: "20px"
                            }}
                        >

                            <input
                                type="text"
                                placeholder="Search Customer Name"
                                value={filters.name}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        name: e.target.value
                                    })
                                }
                            />

                            <select
                                value={filters.status}
                                onChange={(e) =>
                                    setFilters({
                                        ...filters,
                                        status: e.target.value
                                    })
                                }
                            >

                                <option value="">
                                    All Status
                                </option>

                                <option value="Processing">
                                    Processing
                                </option>

                                <option value="Shipped">
                                    Shipped
                                </option>

                                <option value="Delivered">
                                    Delivered
                                </option>

                                <option value="Cancelled">
                                    Cancelled
                                </option>

                            </select>

                            <button
                                className="btn btn-info"
                                onClick={handleSearch}
                            >
                                Search
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={handleReset}
                            >
                                Reset
                            </button>

                        </div>



                        <div className="table-responsive">

                            <table
                                className="table table-bordered" style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    fontSize: "13px"
                                }}
                            >

                                <thead>

                                    <tr style={{ background: "#f8f9fa" }}>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>S.No</th>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Customer</th>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Products</th>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Total</th>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Status</th>

                                        <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Date</th>

                                        {/* <th style={{ border: "1px solid #dee2e6", padding: "10px" }}>Action</th> */}

                                    </tr>

                                </thead>

                                <tbody>
                                    {/* console.log("ggggg",orders) */}
                                    {

                                        orders.map((order, index) => (

                                            <tr key={order._id}>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>

                                                    {index + 1}

                                                </td>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>

                                                    <strong>

                                                     Name:   {order.user_id?.first_name}

                                                        {" "}

                                                        {order.user_id?.last_name}

                                                    </strong>

                                                    <br />

                                              Email:      {order.user_id?.email}

                                                    <br />a

                                                  phone Number:  {order.user_id?.phone_no}

                                                </td>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>

                                                    {

                                                        order.items.map((item, i) => (

                                                            <div
                                                                key={i}
                                                                style={{
                                                                    marginBottom: "10px"
                                                                }}
                                                            >

                                                              

                                                                <br />

                                                                <b>

                                                                    {item.product_id?.name}

                                                                </b>

                                                                <br />

                                                                Qty :

                                                                {item.quantity}

                                                                <br />

                                                                price:  ₹

                                                                {item.product_id?.discount_amount.toLocaleString("en-IN")}

                                                            </div>

                                                        ))

                                                    }

                                                </td>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>
                                                    ₹{
                                                        order.items.reduce(
                                                            (total, item) =>
                                                                total + (item.product_id.discount_amount * item.quantity),
                                                            0
                                                        )
                                                    }
                                                </td>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>

                                                    <select

                                                        value={order.order_status}

                                                        onChange={(e) => {

                                                            order.order_status =
                                                                e.target.value;

                                                            updateStatus(order);

                                                        }}

                                                    >

                                                        <option value="Processing">

                                                            Processing

                                                        </option>

                                                        <option value="Shipped">

                                                            Shipped

                                                        </option>

                                                        <option value="Delivered">

                                                            Delivered

                                                        </option>

                                                        <option value="Cancelled">

                                                            Cancelled

                                                        </option>

                                                    </select>

                                                </td>

                                                <td style={{ border: "1px solid #dee2e6", padding: "10px" }}>

                                                    {

                                                        new Date(order.createdAt)

                                                            .toLocaleDateString(
                                                                "en-GB"
                                                            )

                                                    }

                                                </td>

                                                {/* <td style={{ border: "1px solid #dee2e6", padding: "10px" }}> */}

                                                {/* <button
    className="btn btn-primary btn-sm"
    onClick={() => viewOrder(order)}
>
    View
</button> */}

                                                {/* </td> */}

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    )
}