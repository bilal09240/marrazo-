import React from 'react'
import Hotdeals from './Hotdeals'
import Specialoffer from './Specialoffer'
// import Producttag from './Producttag'
import Newsletter from './Newsletter'
import Testimonials from './Testimonials'

export default function Sidebar() {
  return (
    <div className="col-xs-12 col-sm-12 col-md-3 sidebar">
      <Hotdeals />
      <Specialoffer/>
      {/* <Producttag/> */}
      {/* <Specialoffer/> */}
      {/* <Newsletter/> */}
      <Testimonials/>
    </div>

  )
}
