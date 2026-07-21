import React from 'react'
import Herosec from './Herosec'
import Newproduct from './Newproduct'
import Banner from './Banner'
import Featuredpro from './Featuredpro'
import Blogs from './Blogs'

export default function Maincontents() {
  return (
    <div>
        <Herosec/>
        <Newproduct/>
        <Banner/>
        {/* <Featuredpro/> */}
        <Blogs/>
    </div>
  )
}
