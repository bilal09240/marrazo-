import React, { useEffect } from 'react'
import { useNavigate , useLocation} from 'react-router-dom'


export default function Sidebar() {
    const navigate = useNavigate()   
      const location = useLocation();
      const currentPage=location.pathname

    return (
        <aside className="admin-sidebar" id="adminSidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <i className="fa fa-shopping-bag" />
                </div>
                <div>
                    <strong>Marazzo Admin</strong>
                    <br />
                    <small>Control Panel</small>
                </div>
            </div>
            <nav className="sidebar-menu">
                <a className={currentPage==='/admin/dashboard'? 'active':''} onClick={() => navigate('/admin/dashboard')}>
                    <i className="fa fa-dashboard" /> Dashboard
                </a>
                <a className={currentPage==='/admin/dashboard/customers'? 'active':''} onClick={() => navigate('/admin/dashboard/customers')}>
                    <i className="fa fa-users" /> Customer Manager
                </a>
                  <a className={currentPage==='/admin/dashboard/category'? 'active':''} onClick={() => navigate('/admin/dashboard/category')}>
                    <i className="fa fa-users" /> Category Manager
                </a>
                 <a className={currentPage==='/admin/dashboard/product'? 'active':''} onClick={() => navigate('/admin/dashboard/product')}>
                    <i className="fa fa-dashboard" />Product Manager
                </a>
                  <a className={currentPage==='/admin/dashboard/contact-us'? 'active':''} onClick={() => navigate('/admin/dashboard/contact-us')}>
                    <i className="fa fa-users" /> Contact-Us
                </a>
                   <a className={currentPage==='/admin/dashboard/order'? 'active':''} onClick={() => navigate('/admin/dashboard/order')}>
                    <i className="fa fa-users" /> Order
                </a>
                {/* <a className="" onClick={() => navigate('/admin/dashboard/my-profile')}>
                    <i className="fa fa-user-circle" /> My Profile
                </a>
                <a className="logout-link" onClick={handleLogOut} data-admin-logout="">
                    <i className="fa fa-sign-out" /> Logout
                </a> */}
            </nav>
        </aside>

    )
}
