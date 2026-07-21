import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState("")
  const navigate = useNavigate()
  const token = localStorage.getItem("admin_token")
  const handleLogOut = (() => {
    localStorage.clear()
  })
  useEffect(() => {
    if (!token) {
      navigate("/admin")
    }
  }, [])

  return (
    <div>
      <header className="admin-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button className="admin-toggle" id="sidebarToggle">
            <i className="fa fa-bars" />
          </button>
          <div className="topbar-title">
            <h4>Dashboard</h4>
            <small>Modern responsive admin panel</small>
          </div>
        </div>


        <div className={`dropdown profile-dropdown ${open ? 'open' : ''}`}>
          <a className="dropdown-toggle" style={{ cursor: 'pointer' }} onClick={() => setOpen(!open)}>
            <span className="avatar">A</span>
            <span className="admin-name">Admin</span>{" "}
            <i className="fa fa-angle-down" />
          </a>
          <ul className="dropdown-menu dropdown-menu-right">
            <li>
              <Link to='/admin/dashboard/my-profile'>
                <i className="fa fa-user" /> My Profile
              </Link>
            </li>
            <li className="divider" />
            <li>
              <Link to='/admin' onClick={handleLogOut} data-admin-logout="">
                <i className="fa fa-sign-out" /> Logout
              </Link>
            </li>
          </ul>
        </div>
      </header>
    </div>
  )
}
