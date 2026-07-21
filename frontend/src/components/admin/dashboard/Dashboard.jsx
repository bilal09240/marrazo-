import React from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Header from './Header'


export default function Dashboard() {
  const navigate = useNavigate()
  return (    
    <>
      <Sidebar/>
      
      <div className="admin-layout">      
      <div className="mobile-overlay" id="mobileOverlay" />      
      <main className="admin-main">    
        <Header/>    
        <section className="admin-content">          
          <ol className="breadcrumb admin-breadcrumb">
            <li className="active">Dashboard</li>
          </ol>
          <div className="row">
            <div className="col-md-3 col-sm-6">
              <div className="admin-card metric-card">
                <div>
                  <span>Total Customers</span>
                  <h3>1,245</h3>
                  <small className="text-success">
                    <i className="fa fa-arrow-up" /> 12% this month
                  </small>
                </div>
                <div className="metric-icon primary">
                  <i className="fa fa-users" />
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="admin-card metric-card">
                <div>
                  <span>Active Customers</span>
                  <h3>982</h3>
                  <small className="text-success">
                    <i className="fa fa-check" /> Healthy growth
                  </small>
                </div>
                <div className="metric-icon success">
                  <i className="fa fa-user-plus" />
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="admin-card metric-card">
                <div>
                  <span>Pending Customers</span>
                  <h3>86</h3>
                  <small className="text-warning">
                    <i className="fa fa-clock-o" /> Needs review
                  </small>
                </div>
                <div className="metric-icon warning">
                  <i className="fa fa-hourglass-half" />
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="admin-card metric-card">
                <div>
                  <span>Total Revenue</span>
                  <h3>₹8.7L</h3>
                  <small className="text-info">
                    <i className="fa fa-line-chart" /> Updated today
                  </small>
                </div>
                <div className="metric-icon info">
                  <i className="fa fa-inr" />
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-8">
              <div className="admin-card">
                <div className="section-title">
                  <h4>Recent Activity</h4>
                  <a onClick={()=>navigate('/admin/dashboard/customers')}                 
                  className="btn admin-btn-primary"
                >
                  <i  /> View Customers
                </a>
                </div>
                <ul className="activity-list">
                  <li>
                    <span className="activity-dot" />
                    <div>
                      <strong>New customer registered</strong>
                      <br />
                      <small>Aarav Sharma was added to the customer manager.</small>
                    </div>
                  </li>
                  <li>
                    <span
                      className="activity-dot"
                      style={{ background: "#10b981" }}
                    />
                    <div>
                      <strong>Customer status updated</strong>
                      <br />
                      <small>Priya Mehta marked as Active.</small>
                    </div>
                  </li>
                  <li>
                    <span
                      className="activity-dot"
                      style={{ background: "#f59e0b" }}
                    />
                    <div>
                      <strong>Pending verification</strong>
                      <br />
                      <small>Rahul Verma requires profile verification.</small>
                    </div>
                  </li>
                  <li>
                    <span
                      className="activity-dot"
                      style={{ background: "#0ea5e9" }}
                    />
                    <div>
                      <strong>Export requested</strong>
                      <br />
                      <small>Customer report export button clicked.</small>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="admin-card">
                <h4 className="form-section-title">Admin Summary</h4>
                <p className="text-muted">
                  Use this dashboard to review customer activity, revenue status,
                  and customer management actions.
                </p>
                <a
                  onClick={()=>{navigate('/admin/dashboard/add-customer')}}
                  className="btn admin-btn-primary btn-block"
                >
                  <i className="fa fa-plus" /> Add Customer
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  )
}
