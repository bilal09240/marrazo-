import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../Header";
import Footer from "../../Footer";

function Resetpassword() {

    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return Swal.fire({
                icon: "error",
                title: "Error",
                text: "Password and Confirm Password do not match"
            });
        }

        try {

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/reset-password/${token}`,
                {
                    password,
                    confirmPassword
                }
            );

            if (response.data.success) {

                await Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: response.data.message
                });

                navigate("/login");

            } else {

                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: response.data.message
                });

            }

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Something went wrong"
            });

        }
    };

    return (
        <>
        <Header></Header>
        <div
            className="container-fluid"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #ffffff, #f5f7fa)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px"
            }}
        >

            <div className="col-md-5 col-lg-4">

                <div
                    className="card shadow-lg border-0"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <div className="card-body p-5">

                        <div className="text-center mb-4">

                            <div
                                style={{
                                    width: "70px",
                                    height: "70px",
                                    borderRadius: "50%",
                                    background: "#0d6efd",
                                    color: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 15px",
                                    fontSize: "30px"
                                }}
                            >
                                🔒
                            </div>

                            <h3 className="fw-bold">
                                Reset Password
                            </h3>

                            <p className="text-muted">
                                Create a new secure password for your account.
                            </p>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    New Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter New Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{
                                        height: "50px",
                                        borderRadius: "10px"
                                    }}
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Confirm Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Confirm Password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    style={{
                                        height: "50px",
                                        borderRadius: "10px"
                                    }}
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                style={{
                                    height: "50px",
                                    borderRadius: "10px",
                                    fontWeight: "600",
                                    fontSize: "17px",
                                     marginTop:"10px",
                        marginLeft:"72px"
                                }}
                            >
                                Reset Password
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
        <Footer></Footer>
        </>
    );
}

export default Resetpassword;