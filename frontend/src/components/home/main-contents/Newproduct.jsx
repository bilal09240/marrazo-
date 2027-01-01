// import React from "react";
import React, { use, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";





const tagColors = {
  new: { background: "#2196f3", color: "#fff" },
  sale: { background: "#f5c518", color: "#fff" },
  hot: { background: "#f44336", color: "#fff" },
};

function ProductCard({ p }) {
    const navigate = useNavigate();

    const handleAddCart = async (product_id) => {
        const token = localStorage.getItem("token");

        if (!token) {
            Swal.fire({
                icon: "warning",
                title: "Login Required",
                text: "Please login first."
            });
            return;
        }

        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/add-cart`,
                {
                    product_id: product_id
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(response.data);

            Swal.fire({
                icon: "success",
                title: "Added!",
                text: response.data.message || "Product added to cart successfully.",
                timer: 1500,
                showConfirmButton: false
            });

        } catch (error) {
            console.log(error);

              Swal.fire({
        icon: "error",
        title: "Already Added",
        text: error.response?.data?.message || "Product is already added to cart."
    });
        }
    };

  return (
    <div
      style={{
        width: "100%",
        background: "#fff",
        border: "1px solid #e5e5e5",
        borderRadius: "3px",
        overflow: "hidden",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 4px 15px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
    > 
    <div       onClick={() => navigate(`/detail/${p._id}`)}
>
      {/* Product Image */}
      <div style={{ position: "relative" }}>
      <img
  src={
    p.image
      ? `${process.env.REACT_APP_API_URL}/uploads/${p.image}`
      : `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`
  }
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`;
  }}
  alt={p.name}
  style={{
    width: "100%",
    height: "255px",
    objectFit: "cover",
    display:"block"
  }}
/>

        {p.tag && (
          <span
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              width: 55,
              height: 55,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textTransform: "uppercase",
              fontSize: "13px",
              fontWeight: 700,
              ...tagColors[p.tag],
            }}
          >
            {p.tag}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div style={{ padding: "15px" }}>
        <h4
          style={{
            margin: "0 0 8px",
            fontSize: "16px",
            fontWeight: 500,
          }}
        >
          <a
            href="/"
            style={{
              color: "#1e88e5",
              textDecoration: "none",
            }}
          >
            {p.name}
          </a>
        </h4>

        <div style={{ marginBottom: "15px" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#222",
              marginRight: "8px",
            }}
          >
            ₹{p.discount_amount.toLocaleString("en-IN")}
          </span>

          <span
            style={{
              color: "#999",
              textDecoration: "line-through",
              fontSize: "14px",
            }}
          >
            ₹{p.price.toLocaleString("en-IN")}
          </span>
        </div>
</div>
      
      </div>
        {/* Add To Cart */}
       <button
  onClick={(e) => {
    e.stopPropagation();
    handleAddCart(p._id);
  }}
  style={{
    width: "100%",
    height: "42px",
    border: "1px solid #2196f3",
    background: "#fff",
    color: "#000",
    fontWeight: "700",
    fontSize: "13px",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.background = "#2196f3";
    e.target.style.color = "#fff";
  }}
  onMouseLeave={(e) => {
    e.target.style.background = "#fff";
    e.target.style.color = "#000";
  }}
>
  ADD TO CART
</button>

        {/* Icons */}
        {/* <div
          style={{
            marginTop: "12px",
            display: "flex",
            gap: "15px",
          }}
        >
          <a href="/" style={{ color: "#2196f3" }}>
            <i className="fa fa-heart" />
          </a>

          <a href="/" style={{ color: "#2196f3" }}>
            <i className="fa fa-signal" />
          </a>
        </div> */}  
    </div>
  );
}

export default function Newproduct() {

 
  const[product,setProduct]=useState([])
  const[loading,setLoading]=useState(true)
   const row1 = product.slice(0, 4);
  const row2 = product.slice(4, 8);
  const handleProduct=async()=>{
    setLoading(true)
    try {
      const response=await axios.get(`${process.env.REACT_APP_API_URL}/get`)
      setProduct(Array.isArray(response.data?.data) ? response.data.data : [])
      
    } catch (error) {
      console.log("error",error)
      setProduct([])
    } finally {
      setLoading(false)
    }
  }
useEffect(() => {
  handleProduct();
}, []);


  return (
    <div
      id="product-tabs-slider"
      className="scroll-tabs outer-top-vs"
      style={{
        width: "100%",
        padding: "21px 20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          borderBottom: "1px solid #e5e5e5",
          marginBottom: "25px",
          paddingBottom: "12px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          New Products
        </h3>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#555" }}>
          <h4>Loading products...</h4>
        </div>
      ) : product.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#555" }}>
          <h4>No products available right now.</h4>
        </div>
      ) : (
        <>
          {/* First Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "22px",
              marginBottom: "22px",
            }}
          >
            {row1.map((p, idx) => (
              <ProductCard key={p._id || idx} p={p} />
            ))}
          </div>

          {/* Second Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "22px",
            }}
          >
            {row2.map((p, idx) => (
              <ProductCard key={p._id || idx} p={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
