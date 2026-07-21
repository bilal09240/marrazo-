import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Header from "../Header";
import Footer from "../Footer";
import { useNavigate } from "react-router-dom";

export default function Profileuser() {
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [address, setAddress] = useState("");
    const [dob, setDob] = useState("");
    const [isEditing, setIsEditing] = useState(false);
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

                toast.success(response.data.message || "Profile updated");
                setIsEditing(false);
                getProfile();

            }

        } catch (error) {

            console.log(error);
            toast.error("Couldn't save your changes. Please try again.");

        } finally {

            setIsSaving(false);

        }

    };

    const handleAvatarClick = () => {
        if (isEditing) {
            fileInputRef.current?.click();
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
                        --success: #2F7A5C;
                        --danger: #B3432B;
                        --radius: 18px;

                        font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
                        background: var(--paper);
                        min-height: 100vh;
                        padding: 56px 24px 88px;
                        box-sizing: border-box;
                    }

                    .acct-page * { box-sizing: border-box; }

                    .acct-shell {
                        max-width: 880px;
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

                    /* ---- Membership card hero ---- */

                    .id-card {
                        position: relative;
                        background: linear-gradient(155deg, var(--ink) 0%, var(--ink-soft) 65%, var(--ink) 100%);
                        border-radius: var(--radius);
                        padding: 40px 44px;
                        color: #F2EFE8;
                        overflow: hidden;
                        box-shadow: 0 24px 48px -20px rgba(27, 31, 42, 0.45);
                        border: 1px solid rgba(216, 196, 160, 0.25);
                    }

                    .id-card::before {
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

                    .id-card::after {
                        content: "";
                        position: absolute;
                        top: -60%;
                        right: -20%;
                        width: 420px;
                        height: 420px;
                        background: radial-gradient(circle, rgba(176,141,87,0.28) 0%, transparent 70%);
                        pointer-events: none;
                    }

                    .id-card-top {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                        gap: 24px;
                        position: relative;
                        z-index: 1;
                    }

                    .id-card-label {
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 11px;
                        letter-spacing: 0.2em;
                        text-transform: uppercase;
                        color: var(--gold-light);
                        margin: 0 0 4px;
                    }

                    .id-card-body {
                        position: relative;
                        z-index: 1;
                        display: flex;
                        align-items: center;
                        gap: 26px;
                        margin-top: 30px;
                    }

                    .avatar-wrap {
                        position: relative;
                        width: 108px;
                        height: 108px;
                        flex-shrink: 0;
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
                        font-family: 'Fraunces', serif;
                        font-style: italic;
                        font-weight: 500;
                        font-size: 32px;
                        line-height: 1.1;
                        margin: 0 0 8px;
                        color: #FBF9F5;
                    }

                    .id-card-email {
                        font-family: 'IBM Plex Mono', monospace;
                        font-size: 13px;
                        letter-spacing: 0.08em;
                        color: rgba(242,239,232,0.65);
                        margin: 0;
                    }

                    .id-card-actions {
                        position: relative;
                        z-index: 1;
                        flex-shrink: 0;
                    }

                    /* ---- Buttons ---- */

                    .btn-edit, .btn-save, .btn-cancel {
                        font-family: 'Manrope', sans-serif;
                        font-weight: 600;
                        font-size: 13.5px;
                        border-radius: 999px;
                        padding: 11px 24px;
                        border: none;
                        cursor: pointer;
                        transition: all .15s ease;
                    }

                    .btn-edit {
                        background: transparent;
                        color: var(--gold-light);
                        border: 1px solid rgba(217,196,160,0.55);
                    }
                    .btn-edit:hover { background: rgba(217,196,160,0.12); }

                    .btn-save {
                        background: var(--gold);
                        color: var(--ink);
                        margin-right: 10px;
                    }
                    .btn-save:hover { background: var(--gold-light); }
                    .btn-save:disabled { opacity: 0.6; cursor: not-allowed; }

                    .btn-cancel {
                        background: rgba(255,255,255,0.08);
                        color: #F2EFE8;
                    }
                    .btn-cancel:hover { background: rgba(255,255,255,0.16); }

                    /* ---- Form panel ---- */

                    .form-panel {
                        background: var(--panel);
                        border-radius: var(--radius);
                        margin-top: 28px;
                        padding: 40px 44px 12px;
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

                    .section-title.second { margin-top: 12px; }

                    .field-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 26px 32px;
                        margin-bottom: 30px;
                    }

                    @media (max-width: 620px) {
                        .field-grid { grid-template-columns: 1fr; }
                        .id-card-body { flex-wrap: wrap; }
                        .id-card { padding: 32px 26px; }
                        .form-panel { padding: 30px 22px 10px; }
                        .id-card-top { flex-direction: column; }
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
                        border-bottom: 1.5px solid var(--line);
                        padding: 6px 2px 10px;
                        outline: none;
                        transition: border-color .15s ease;
                        resize: none;
                    }

                    .field input:disabled,
                    .field textarea:disabled {
                        color: var(--ink);
                        opacity: 0.75;
                        border-bottom-color: transparent;
                    }

                    .field input:not(:disabled):focus,
                    .field textarea:not(:disabled):focus {
                        border-bottom-color: var(--gold);
                    }

                    .field input:not(:disabled),
                    .field textarea:not(:disabled) {
                        border-bottom-color: var(--gold-light);
                    }

                    .field-hint {
                        font-size: 12px;
                        color: var(--slate);
                        margin-top: 6px;
                    }

                `}</style>

                <div className="acct-shell">

                    <p className="acct-eyebrow">Account</p>

                    <div className="id-card">

                        <div className="id-card-top">
                            <div>
                                <p className="id-card-label">Member profile</p>
                            </div>

                            <div className="id-card-actions">
                                {!isEditing ? (
                                  <button
  type="button"
  className="btn-edit"
  onClick={() => navigate("/user-profile-edit")}
>
  Edit Profile
</button>
                                ) : (
                                    <>
                                        <button
                                            type="submit"
                                            form="profileForm"
                                            className="btn-save"
                                            disabled={isSaving}
                                        >
                                            {isSaving ? "Saving…" : "Save changes"}
                                        </button>
                                        <button
                                            type="button"
                                            className="btn-cancel"
                                            onClick={() => {
                                                setIsEditing(false);
                                                setImage(null);
                                                getProfile();
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="id-card-body">

                            <div className="avatar-wrap">
                                <div className="avatar-ring">
                                    {avatarSrc ? (
                                        <img src={avatarSrc} alt="Profile" className="avatar-img" />
                                    ) : (
                                        <div className="avatar-fallback">{initials || "?"}</div>
                                    )}
                                </div>

                                {isEditing && (
                                    <div
                                        className="avatar-edit-badge"
                                        onClick={handleAvatarClick}
                                        title="Change photo"
                                    >
                                        ✎
                                    </div>
                                )}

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

                            <div>
                                <h1 className="id-card-name">
                                    {isLoading ? "Loading…" : `${firstName} ${lastName}`.trim() || "Your name"}
                                </h1>
                                <p className="id-card-email">{email || "—"}</p>
                            </div>

                        </div>

                    </div>

                    <div className="form-panel">

                        <form id="profileForm" onSubmit={updateProfile}>

                            <h2 className="section-title">Personal details</h2>

                            <div className="field-grid">

                                <div className="field">
                                    <label htmlFor="firstName">First name</label>
                                    <input
                                        id="firstName"
                                        value={firstName}
                                        disabled={!isEditing}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="lastName">Last name</label>
                                    <input
                                        id="lastName"
                                        value={lastName}
                                        disabled={!isEditing}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="dob">Date of birth</label>
                                    <input
                                        id="dob"
                                        type="date"
                                        value={dob}
                                        disabled={!isEditing}
                                        onChange={(e) => setDob(e.target.value)}
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="phoneNo">Mobile number</label>
                                    <input
                                        id="phoneNo"
                                        type="text"
                                        value={phoneNo}
                                        disabled={!isEditing}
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
                                    <label htmlFor="address">Shipping address</label>
                                    <textarea
                                        id="address"
                                        rows="3"
                                        value={address}
                                        disabled={!isEditing}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}
