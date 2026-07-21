import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";
import Header from "../../Header";
import Footer from "../../Footer";

function Forgotpassword() {

    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/forgot-password`,
                { email }
            );

            if (response.data.success) {

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: response.data.message
                });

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
        style={{
            width: "100%",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg, #ffffff, #f5f7fa)"
        }}
    >
        <div
            style={{
                width: "420px",
                background: "#fff",
                padding: "40px",
                borderRadius: "15px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
        >
            <h2
                style={{
                    textAlign: "center",
                    fontWeight: "bold",
                    marginBottom: "10px"
                }}
            >
                Forgot Password
            </h2>

            <p
                style={{
                    textAlign: "center",
                    color: "#777",
                    marginBottom: "30px"
                }}
            >
                Enter your registered email to receive a password reset link.
            </p>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label className="form-label fw-bold">
                        Email Address
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        fontWeight: "bold",
                        fontSize: "16px",
                        marginTop:"10px",
                        marginLeft:"72px"
                    }}
                >
                    Send Reset Link
                </button>

            </form>
        </div>
    </div>
    <Footer></Footer>
    </>
);
}

export default Forgotpassword;