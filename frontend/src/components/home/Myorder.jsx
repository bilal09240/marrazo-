import React from 'react'
import { useEffect, useState } from "react";
import axios from "axios";
import "./myorder.css";
import Header from '../Header';
import Footer from '../Footer';

export default function Myorder() {
    const [orders, setOrders] = useState([]);
    const getOrders = async () => {
    try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
            `${process.env.REACT_APP_API_URL}/my-orders`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        if (response.data.success) {
            // console.log("ooo",response.data.data)
            setOrders(response.data.data);
        }
    } catch (error) {
        console.log(error);
    }

};
useEffect(() => {

    getOrders();

}, []);

const getStatusClass = (status) => {
    switch ((status || "").toLowerCase()) {
        case "delivered":
            return "status-badge status-delivered";
        case "cancelled":
            return "status-badge status-cancelled";
        case "shipped":
            return "status-badge status-shipped";
        case "pending":
            return "status-badge status-pending";
        default:
            return "status-badge status-default";
    }
};

return (
<>
<Header></Header>
<div className="container mt-5 myorders-page">

<h2 className="myorders-title">My Orders</h2>

{
orders.length === 0 && (
    <div className="empty-orders">
        <p>No orders found yet.</p>
    </div>
)
}


{
orders.map((order,index)=>(

<div
key={index}
className="card mt-3 p-3 order-card"
>

<div className="order-card-header">

<h5 className="order-status-line">

Order Status :

<span className={getStatusClass(order.order_status)}>
    {order.order_status}
</span>

</h5>

<h6 className="order-total">

Total :

₹{
  order.items.reduce(
    (total, item) =>
      total + (item.product_id.discount_amount * item.quantity),
    0
  )
}
</h6>

<p className="order-date">

Date :

{
    new Date(order.createdAt).toLocaleDateString("en-GB")
}

</p>

</div>

<hr/>

<div className="order-items-wrapper">

{

order.items.map((item,index)=>(

<div
key={index}
className="order-item-row"
>

<img
  src={
    item.product_id?.image
      ? `${process.env.REACT_APP_API_URL}/uploads/${item.product_id.image}`
      : `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`
  }
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`;
  }}
  alt={item.product_id?.name || "Product"}
  width="80"
  className="order-item-img"
/>

<div className="order-item-info">

<h6 className="order-item-name">

{item.product_id.name}

</h6>

<p className="order-item-price">
    <del>₹{item.product_id.price}</del>
</p>

<p style={{ color: "green", fontWeight: "bold" }}>
    ₹{item.product_id.discount_amount}
</p>

<p style={{ color: "red" }}>
    You Saved ₹{item.product_id.price - item.product_id.discount_amount}
</p>

<p className="order-item-qty">
    Quantity : {item.quantity}
</p>

</div>

</div>

))

}

</div>

</div>

))

}
{/* console.log("ooo",order) */}

</div>
<Footer></Footer>
</>
)
}
