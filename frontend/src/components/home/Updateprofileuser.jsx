import React, { useEffect, useRef, useState } from "react";
import Header from "../Header";
import Footer from "../Footer";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function Updateprofileuser() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [address, setAddress] = useState("");
    const [dob, setDob] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const fileInputRef = useRef(null);

    const getProfile = async () => {

        try {

            setIsLoading(true);

            const response = await axios.post(

                `${process.env.REACT_APP_API_URL}/my-profile`,

                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response.data.success) {

                const data = response.data.data;
                setFirstName(data.first_name);
                setLastName(data.last_name);
                setEmail(data.email);
                setPhoneNo(data.phone_no);
                setAddress(data.address);
                setDob(data.dob ? data.dob.split("T")[0] : "");

                setPreview(data.image);

            }

        } catch (error) {

            console.log(error);
            toast.error("Couldn't load your profile. Please refresh the page.");

        } finally {

            setIsLoading(false);

        }

    };

    useEffect(() => {

        getProfile();

    }, []);

    const updateProfile = async (e) => {

        e.preventDefault();

        try {

            setIsSaving(true);

            const formData = new FormData();

            formData.append("first_name", firstName);
            formData.append("last_name", lastName);
            formData.append("phone_no", phoneNo);
            formData.append("address", address);
            formData.append("dob", dob);

            if (image) {
                formData.append("image", image);
            }

            const response = await axios.put(

                `${process.env.REACT_APP_API_URL}/update-profile`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }

            );

            if (response.data.success) {

                toast.success(response.data.message || "Profile updated successfully");
                getProfile();

            } else {

                toast.error(response.data.message || "Couldn't update your profile.");

            }

        } catch (error) {

            console.log(error);
            toast.error("Couldn't update your profile. Please try again.");

        } finally {

            setIsSaving(false);

        }

    };

    const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();

    const avatarSrc = preview
        ? preview.startsWith("blob:")
            ? preview
            : `${process.env.REACT_APP_API_URL}/uploads/${preview}`
        : null;

    return (

        <>

            <Header />

            <ToastContainer position="bottom-right" />

            <div className="acct-page">

                <style>{`

                    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;1,500&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

                    .acct-page {
                        --ink: #1B1F2A;
                        --ink-soft: #2B3040;
                        --paper: #FAF8F4;
                        --panel: #FFFFFF;
                        --gold: #B08D57;
                        --gold-light: #D9C4A0;
                        --slate: #6B7280;
                        --line: #E4E0D8;
                        --radius: 18px;

                        font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
                        background: var(--paper);
                        min-height: 100vh;
                        padding: 56px 24px 88px;
                        box-sizing: border-box;
                    }

                    .acct-page * { box-sizing: border-box; }

                    .acct-shell {
                        max-width: 640px;
                        margin: 0 auto;
                    }

                    .acct-eyebrow {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 11px;
                        letter-spacing: 0.18em;
                        text-transform: uppercase;
                        color: var(--slate);
                        margin: 0 0 18px 2px;
                    }

                    .acct-eyebrow::before {
                        content: "";
                        width: 22px;
                        height: 1px;
                        background: var(--gold);
                        display: inline-block;
                    }

                    /* ---- Card header with avatar ---- */

                    .edit-card {
                        position: relative;
                        background: linear-gradient(155deg, var(--ink) 0%, var(--ink-soft) 65%, var(--ink) 100%);
                        border-radius: var(--radius);
                        padding: 40px 44px;
                        color: #F2EFE8;
                        overflow: hidden;
                        box-shadow: 0 24px 48px -20px rgba(27, 31, 42, 0.45);
                        border: 1px solid rgba(216, 196, 160, 0.25);
                        text-align: center;
                    }

                    .edit-card::before {
                        content: "";
                        position: absolute;
                        inset: 0;
                        background:
                            repeating-linear-gradient(
                                115deg,
                                rgba(255,255,255,0.035) 0px,
                                rgba(255,255,255,0.035) 1px,
                                transparent 1px,
                                transparent 9px
                            );
                        pointer-events: none;
                    }

                    .edit-card::after {
                        content: "";
                        position: absolute;
                        top: -60%;
                        right: -10%;
                        width: 380px;
                        height: 380px;
                        background: radial-gradient(circle, rgba(176,141,87,0.28) 0%, transparent 70%);
                        pointer-events: none;
                    }

                    .id-card-label {
                        position: relative;
                        z-index: 1;
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 11px;
                        letter-spacing: 0.2em;
                        text-transform: uppercase;
                        color: var(--gold-light);
                        margin: 0 0 26px;
                    }

                    .avatar-wrap {
                        position: relative;
                        width: 108px;
                        height: 108px;
                        margin: 0 auto 20px;
                        z-index: 1;
                    }

                    .avatar-ring {
                        width: 108px;
                        height: 108px;
                        border-radius: 50%;
                        padding: 3px;
                        background: linear-gradient(135deg, var(--gold), var(--gold-light));
                    }

                    .avatar-img, .avatar-fallback {
                        width: 100%;
                        height: 100%;
                        border-radius: 50%;
                        object-fit: cover;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: var(--ink-soft);
                        color: #F2EFE8;
                        font-family: 'Fraunces', serif;
                        font-size: 34px;
                        border: 3px solid var(--ink);
                    }

                    .avatar-edit-badge {
                        position: absolute;
                        bottom: 2px;
                        right: 2px;
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        background: var(--gold);
                        border: 3px solid var(--ink);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        font-size: 14px;
                        color: var(--ink);
                        transition: transform .15s ease;
                    }

                    .avatar-edit-badge:hover { transform: scale(1.08); }

                    .id-card-name {
                        position: relative;
                        z-index: 1;
                        font-family: 'Fraunces', serif;
                        font-style: italic;
                        font-weight: 500;
                        font-size: 28px;
                        line-height: 1.1;
                        margin: 0 0 6px;
                        color: #FBF9F5;
                    }

                    .id-card-email {
                        position: relative;
                        z-index: 1;
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 13px;
                        letter-spacing: 0.08em;
                        color: rgba(242,239,232,0.65);
                        margin: 0;
                    }

                    /* ---- Form panel ---- */

                    .form-panel {
                        background: var(--panel);
                        border-radius: var(--radius);
                        margin-top: 28px;
                        padding: 40px 44px;
                        border: 1px solid var(--line);
                    }

                    .section-title {
                        font-family: 'Fraunces', serif;
                        font-size: 20px;
                        font-weight: 500;
                        color: var(--ink);
                        margin: 0 0 26px;
                        padding-bottom: 14px;
                        border-bottom: 1px solid var(--line);
                    }

                    .section-title.second { margin-top: 34px; }

                    .field-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 26px 32px;
                    }

                    @media (max-width: 560px) {
                        .field-grid { grid-template-columns: 1fr; }
                        .edit-card { padding: 32px 26px; }
                        .form-panel { padding: 30px 22px; }
                    }

                    .field.full { grid-column: 1 / -1; }

                    .field label {
                        display: block;
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 10.5px;
                        letter-spacing: 0.14em;
                        text-transform: uppercase;
                        color: var(--slate);
                        margin-bottom: 8px;
                    }

                    .field input,
                    .field textarea {
                        width: 100%;
                        font-family: 'Manrope', sans-serif;
                        font-size: 15px;
                        color: var(--ink);
                        background: transparent;
                        border: none;
                        border-bottom: 1.5px solid var(--gold-light);
                        padding: 6px 2px 10px;
                        outline: none;
                        transition: border-color .15s ease;
                        resize: none;
                    }

                    .field input:focus,
                    .field textarea:focus {
                        border-bottom-color: var(--gold);
                    }

                    .field input:disabled {
                        color: var(--ink);
                        opacity: 0.75;
                        border-bottom-color: transparent;
                    }

                    .field-hint {
                        font-size: 12px;
                        color: var(--slate);
                        margin-top: 6px;
                    }

                    .btn-save {
                        width: 100%;
                        margin-top: 36px;
                        font-family: 'Manrope', sans-serif;
                        font-weight: 600;
                        font-size: 14.5px;
                        border-radius: 999px;
                        padding: 14px 24px;
                        border: none;
                        cursor: pointer;
                        background: var(--ink);
                        color: #FBF9F5;
                        transition: all .15s ease;
                    }

                    .btn-save:hover { background: var(--ink-soft); }
                    .btn-save:disabled { opacity: 0.6; cursor: not-allowed; }

                `}</style>

                <div className="acct-shell">

                    <p className="acct-eyebrow">Account settings</p>

                    <div className="edit-card">

                        <p className="id-card-label">Editing profile</p>

                        <div className="avatar-wrap">
                            <div className="avatar-ring">
                                {avatarSrc ? (
                                    <img src={avatarSrc} alt="Profile" className="avatar-img" />
                                ) : (
                                    <div className="avatar-fallback">{initials || "?"}</div>
                                )}
                            </div>

                            <div
                                className="avatar-edit-badge"
                                onClick={() => fileInputRef.current?.click()}
                                title="Change photo"
                            >
                                ✎
                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setImage(file);
                                        setPreview(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>

                        <h1 className="id-card-name">
                            {isLoading ? "Loading…" : `${firstName} ${lastName}`.trim() || "Your name"}
                        </h1>
                        <p className="id-card-email">{email || "—"}</p>

                    </div>

                    <div className="form-panel">

                        <form onSubmit={updateProfile}>

                            <h2 className="section-title">Personal details</h2>

                            <div className="field-grid">

                                <div className="field">
                                    <label htmlFor="firstName">First name</label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="lastName">Last name</label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="dob">Date of birth</label>
                                    <input
                                        id="dob"
                                        type="date"
                                        value={dob}
                                        onChange={(e) => setDob(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="phoneNo">Phone</label>
                                    <input
                                        id="phoneNo"
                                        type="text"
                                        value={phoneNo}
                                        onChange={(e) => setPhoneNo(e.target.value)}
                                    />
                                </div>

                            </div>

                            <h2 className="section-title second">Contact &amp; delivery</h2>

                            <div className="field-grid">

                                <div className="field full">
                                    <label htmlFor="email">Email address</label>
                                    <input id="email" type="email" value={email} disabled />
                                    <p className="field-hint">Contact support to change the email on your account.</p>
                                </div>

                                <div className="field full">
                                    <label htmlFor="address">Address</label>
                                    <textarea
                                        id="address"
                                        rows="4"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>

                            </div>

                            <button
                                className="btn-save"
                                type="submit"
                                disabled={isSaving}
                            >
                                {isSaving ? "Updating…" : "Update profile"}
                            </button>

                        </form>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}
