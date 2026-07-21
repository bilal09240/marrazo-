import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "../Header";
import { Link } from "react-router-dom";

export default function Changepassword() {

  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (newPassword !== confirmPassword) {
    toast.error("New Password and Confirm Password do not match");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(
     `${process.env.REACT_APP_API_URL}/change-password`,
      {
        currentPassword: oldPassword,
        newPassword,
        confirmPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.data.success) {
      toast.success(res.data.message);

      setTimeout(() => {
        localStorage.removeItem("token");
        navigate("/home/login");
      }, 1500);
    } else {
      toast.error(res.data.message);
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Something went wrong");
  }
};

  return (
    <div>
      <Header></Header>
      <ToastContainer />

      {/* ============================================== BREADCRUMB ============================================== */}
      <div className="breadcrumb">
        <div className="container">
          <div className="breadcrumb-inner">
            <ul className="list-inline list-unstyled">
              <li>
                <a href="#">Home</a>
              </li>
              <li className="active">Change Password</li>
            </ul>
          </div>
        </div>
      </div>
      {/* /.breadcrumb */}

      <div className="body-content outer-top-xs outer-bottom-lg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5 mx-auto" style={{marginLeft:"368px"}}>

              <div
                className="card border-0"
                style={{
                  borderRadius: "6px",
                  boxShadow: "0 2px 15px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                }}
              >
                {/* Card Header */}
                <div
                  className="text-center"
                  style={{
                    background: "#2196f3",
                    padding: "30px 20px",
                    color: "#fff",
                  }}
                >
                  <i
                    className="fa fa-lock"
                    style={{
                      fontSize: "34px",
                      marginBottom: "10px",
                      display: "inline-block",
                    }}
                  />
                  <h3
                    style={{
                      margin: 0,
                      fontWeight: 700,
                      fontSize: "22px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Change Password
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontSize: "13px",
                      opacity: 0.85,
                    }}
                  >
                    Keep your account secure with a strong password
                  </p>
                </div>
                {/* /.card-header */}

                <div className="card-body" style={{ padding: "30px 30px 35px" }}>
                  <form onSubmit={handleSubmit}>

                    {/* Old Password */}
                    <div className="form-group" style={{ marginBottom: "20px" }}>
                      <label
                        style={{
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#333",
                          marginBottom: "6px",
                          display: "block",
                        }}
                      >
                        Old Password
                      </label>
                      <div style={{ position: "relative" }}>
                        <i
                          className="fa fa-lock"
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                          }}
                        />
                        <input
                          type={showOld ? "text" : "password"}
                          placeholder="Enter old password"
                          className="form-control"
                          style={{
                            height: "46px",
                            paddingLeft: "38px",
                            paddingRight: "40px",
                            borderRadius: "4px",
                            border: "1px solid #e0e0e0",
                          }}
                          value={oldPassword}
                          onChange={(e) => setOldPassword(e.target.value)}
                        />
                        <i
                          className={`fa ${showOld ? "fa-eye-slash" : "fa-eye"}`}
                          onClick={() => setShowOld(!showOld)}
                          style={{
                            position: "absolute",
                            top: "50%",
                            right: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        />
                      </div>
                    </div>

                    {/* New Password */}
                    <div className="form-group" style={{ marginBottom: "20px" }}>
                      <label
                        style={{
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#333",
                          marginBottom: "6px",
                          display: "block",
                        }}
                      >
                        New Password
                      </label>
                      <div style={{ position: "relative" }}>
                        <i
                          className="fa fa-lock"
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                          }}
                        />
                        <input
                          type={showNew ? "text" : "password"}
                          placeholder="Enter new password"
                          className="form-control"
                          style={{
                            height: "46px",
                            paddingLeft: "38px",
                            paddingRight: "40px",
                            borderRadius: "4px",
                            border: "1px solid #e0e0e0",
                          }}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <i
                          className={`fa ${showNew ? "fa-eye-slash" : "fa-eye"}`}
                          onClick={() => setShowNew(!showNew)}
                          style={{
                            position: "absolute",
                            top: "50%",
                            right: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        />
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="form-group" style={{ marginBottom: "10px" }}>
                      <label
                        style={{
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#333",
                          marginBottom: "6px",
                          display: "block",
                        }}
                      >
                        Confirm Password
                      </label>
                      <div style={{ position: "relative" }}>
                        <i
                          className="fa fa-lock"
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                          }}
                        />
                        <input
                          type={showConfirm ? "text" : "password"}
                          placeholder="Re-enter new password"
                          className="form-control"
                          style={{
                            height: "46px",
                            paddingLeft: "38px",
                            paddingRight: "40px",
                            borderRadius: "4px",
                            border: "1px solid #e0e0e0",
                          }}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <i
                          className={`fa ${showConfirm ? "fa-eye-slash" : "fa-eye"}`}
                          onClick={() => setShowConfirm(!showConfirm)}
                          style={{
                            position: "absolute",
                            top: "50%",
                            right: "14px",
                            transform: "translateY(-50%)",
                            color: "#aaa",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{
                        width: "100%",
                        height: "46px",
                        marginTop: "15px",
                        fontWeight: 700,
                        fontSize: "14px",
                        letterSpacing: "0.5px",
                        borderRadius: "4px",
                      }}
                    >
                      UPDATE PASSWORD
                    </button>

                    <div className="text-center" style={{ marginTop: "18px" }}>
                      <Link
                        to="/"
                        style={{
                          fontSize: "13px",
                          color: "#2196f3",
                          textDecoration: "none",
                        }}
                      >
                        <i className="fa fa-angle-left" /> Back to Home
                      </Link>
                    </div>

                  </form>
                </div>
                {/* /.card-body */}
              </div>
              {/* /.card */}

            </div>
            {/* /.col */}
          </div>
          {/* /.row */}
        </div>
        {/* /.container */}
      </div>
      {/* /.body-content */}
    </div>
  );
}
