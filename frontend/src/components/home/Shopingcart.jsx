import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from "sweetalert2";
import Header from '../Header';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";



export default function Shopingcart() {
    const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);


  useEffect(() => {
    getCart();
  }, []);

  useEffect(() => {
    calculateTotals();
  }, [cart]);

  const calculateTotals = () => {
    // NOTE: guard against item.product_id being null (e.g. the referenced
    // product was deleted) so reduce() doesn't throw
    const subTotalAmount = cart.reduce(
      (acc, item) => acc + Number(item.product_id?.price || 0),
      0
    );

    const grandTotalAmount = cart.reduce(
      (acc, item) => acc + Number(item.product_id?.discount_amount || 0),
      0
    );

    setSubtotal(subTotalAmount);
    setGrandTotal(grandTotalAmount);
  };

  const getCart = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/get-cart`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      console.log("qqqq", response.data);

      // NOTE: fall back to [] if data is missing so cart.map never runs on null/undefined
      setCart(response.data?.data ?? []);

    } catch (error) {
      console.log(error);
      setCart([]);
    }
  };

  const deleteCart = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove this product from the cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Remove it!",
      cancelButtonText: "Cancel"
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `${process.env.REACT_APP_API_URL}/delete-cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: response.data.message,
        timer: 1500,
        showConfirmButton: false
      });

      getCart();

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong!"
      });

      console.log(error);
    }
  };

  return (
    <div>
      <>
        <Header></Header>
        <div className="breadcrumb">
          <div className="container">
            <div className="breadcrumb-inner">
              <ul className="list-inline list-unstyled">
                <li>
                  <a href="#">Home</a>
                </li>
                <li className="active">Shopping Cart</li>
              </ul>
            </div>
            {/* /.breadcrumb-inner */}
          </div>
          {/* /.container */}
        </div>
        {/* /.breadcrumb */}
        <div className="body-content outer-top-xs">
          <div className="container">
            <div className="row ">
              <div className="shopping-cart">
                <div className="shopping-cart-table ">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th className="cart-romove item">Remove</th>
                          <th className="cart-description item">Image</th>
                          <th className="cart-product-name item">Product Name</th>
                          <th className="cart-sub-total item">Subtotal</th>
                          <th className="cart-total last-item">Grandtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.length === 0 && (
                          <tr>
                            <td colSpan={5}>Your cart is empty.</td>
                          </tr>
                        )}
                        {/* NOTE: skip/guard rows whose product_id is null (product was deleted)
                            instead of letting item.product_id.image crash the render */}
                        {cart.map((item, index) => (
                          <tr key={item._id || index} className="cart-box">
                            <td className="romove-item">
                              <button
                                className="icon"
                                onClick={() => deleteCart(item._id)}
                                style={{
                                  border: "none",
                                  background: "transparent",
                                  cursor: "pointer",
                                }}
                              >
                                <i className="fa fa-trash-o"></i>
                              </button>
                            </td>

                            <td className="cart-image">
                              <Link className="entry-thumbnail" to={`/detail/${item.product_id?._id || ''}`}>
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
                                />
                              </Link>
                            </td>

                            <td className="cart-product-name-info">
                              <h4 className="cart-product-description">
                                <a>{item.product_id?.name || 'Product unavailable'}</a>
                              </h4>
                              <div className="row">
                                <div className="col-sm-12">
                                  <div className="rating rateit-small" />
                                </div>
                                <div className="col-sm-12">
                                  <div className="reviews"></div>
                                </div>
                              </div>

                              <div className="cart-product-info"></div>
                            </td>
                            <td className="cart-product-name-info">
                              <h4 className="cart-product-description">
                                <a>₹{item.product_id?.price.toLocaleString("en-IN") ?? '-'}</a>
                              </h4>
                              <div className="row">
                                <div className="col-sm-12">
                                  <div className="rating rateit-small" />
                                </div>
                                <div className="col-sm-12"></div>
                              </div>

                              <div className="cart-product-info"></div>
                            </td>
                            <td className="cart-product-name-info">
                              <h4 className="cart-product-description">
                                <a>₹{item.product_id?.discount_amount.toLocaleString("en-IN") ?? '-'}</a>
                              </h4>
                              <div className="row">
                                <div className="col-sm-12">
                                  <div className="rating rateit-small" />
                                </div>
                                <div className="col-sm-12"></div>
                              </div>

                              <div className="cart-product-info"></div>
                            </td>
                          </tr>
                        ))}
                      </tbody>

                      <tfoot>
                        <tr>
                          <td colSpan={7}>
                            <div className="shopping-cart-btn">
                              <span className="">
                                <Link
                                  to="/"
                                  className="btn btn-upper btn-primary pull-right outer-right-xs"
                                >
                                  Continue shopping
                                </Link>
                              </span>
                            </div>
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                    {/* /table */}
                  </div>
                </div>
                {/* /.shopping-cart-table */}{" "}

                {/* /.estimate-ship-tax */}
                <div className="col-md-4 col-sm-12 estimate-ship-tax">
                  <table className="table">
                    <thead>
                      <tr></tr>
                    </thead>
                  </table>
                  {/* /table */}
                </div>
                {/* /.estimate-ship-tax */}
                <div className="col-md-4 col-sm-12 cart-shopping-total" style={{ marginLeft: "416px" }}>
                  <table className="table">
                    <thead>
                      <tr>
                      <th>
    <div className="cart-sub-total">
        Subtotal
        <span className="inner-left-md">
            ₹{
                Number(subtotal).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })
            }
        </span>
    </div>

    <div className="cart-grand-total">
        Grand Total
        <span className="inner-left-md">
            ₹{
                Number(grandTotal).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })
            }
        </span>
    </div>
</th>
                      </tr>
                    </thead>
                    {/* /thead */}
                    <tbody>
                      <tr>
                        <td>
                          <div className="cart-checkout-btn pull-right">
                            <button onClick={() => navigate("/checkout")}
                              type="submit"
                              className="btn btn-primary checkout-btn"
                            >
                              PROCCED TO CHEKOUT
                            </button>
                            <span className="">Checkout with multiples address!</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                    {/* /tbody */}
                  </table>
                  {/* /table */}
                </div>
                {/* /.cart-shopping-total */}{" "}
              </div>
              {/* /.shopping-cart */}
            </div>{" "}
            {/* /.row */}
          </div>
          {/* /.container */}
        </div>
        {/* /.body-content */}
        {/* ============================================== INFO BOXES ============================================== */}
        <div className="row our-features-box">
          <div className="container">
            <ul>
              <li>
                <div className="feature-box">
                  <div className="icon-truck" />
                  <div className="content-blocks">We ship worldwide</div>
                </div>
              </li>
              <li>
                <div className="feature-box">
                  <div className="icon-support" />
                  <div className="content-blocks">call +1 800 789 0000</div>
                </div>
              </li>
              <li>
                <div className="feature-box">
                  <div className="icon-money" />
                  <div className="content-blocks">Money Back Guarantee</div>
                </div>
              </li>
              <li>
                <div className="feature-box">
                  <div className="icon-return" />
                  <div className="content">30 days return</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </>
    </div>
  )
}