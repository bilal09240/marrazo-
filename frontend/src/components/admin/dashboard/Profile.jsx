import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import axios from 'axios'
import { format } from 'date-fns';
import { toast, ToastContainer } from 'react-toastify'

export default function Profile() {

    const [img, setImg] = useState("")

    const navigate = useNavigate()


    const [currentPass, setCurrentPass] = useState("")
    const [newPass, setNewPass] = useState("")
    const [cnfNewPass, setCnfNewPass] = useState("")


    const [image, setImage] = useState(null)



   const [profileData,setProfileData] = useState({

first_name:"",
last_name:"",
mobile:"",
address:"",
email:"",
role:"",
image:""

})
const [editData,setEditData] = useState({

first_name:"",
last_name:"",
mobile:"",
address:"",
email:"",
role:"",
image:""

})

    // ==========================
    // GET PROFILE API
    // ==========================

    const profileDataApi = async () => {


        try {

            const token = localStorage.getItem("admin_token")
            const sendToken = {
                token:token
            }
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/my-profile`,

                sendToken
            )
            console.log("profile response",response.data)
            if(response.data.success){
             setProfileData({
first_name:response.data.data.first_name,

last_name:response.data.data.last_name,

mobile:response.data.data.phone_no,

address:response.data.data.address,

email:response.data.data.email,

role:response.data.data.role,

image:response.data.data.image

})

setEditData({

first_name:response.data.data.first_name,

last_name:response.data.data.last_name,

mobile:response.data.data.phone_no,

address:response.data.data.address,

email:response.data.data.email,

role:response.data.data.role,

image:response.data.data.image

})
                if(response.data.data.image){


                    setImg(

                    `${process.env.REACT_APP_API_URL}/uploads/${response.data.data.image}`

                    )


                }

                else{


                    setImg(

                    `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`

                    )


                }
            }
        }

        catch(error){


            console.log(error.message)


        }

    }
    // ==========================
    // INPUT CHANGE
    // ==========================

const handleChange = (e) => {

    let name = e.target.name
    let value = e.target.value

    setEditData({
        first_name: name === "first_name" ? value : editData.first_name,

        last_name: name === "last_name" ? value : editData.last_name,

        mobile: name === "mobile" ? value : editData.mobile,

        address: name === "address" ? value : editData.address,

        email: editData.email,

        role: editData.role,

        image: editData.image
    })

}
    // ==========================
    // UPDATE PROFILE API
    // ==========================
const profileUpdate = async(e)=>{

    e.preventDefault()

    try{

        const token = localStorage.getItem("admin_token")


        const sendData = new FormData()


        sendData.append(
            "token",
            token
        )


        sendData.append(
            "first_name",
            editData.first_name
        )


        sendData.append(
            "last_name",
            editData.last_name
        )


        sendData.append(
            "mobile",
            editData.mobile
        )


        sendData.append(
            "address",
            editData.address
        )


        if(image){

            sendData.append(
                "image",
                image
            )

        }



        const response = await axios.put(

            `${process.env.REACT_APP_API_URL}/update-profile`,

            sendData,

            {

            headers:{

                "Content-Type":"multipart/form-data"

            }

            }

        )


        console.log(response.data)


        if(response.data.success){

            toast.success(response.data.message)

            profileDataApi()

            setImage(null)

        }

        else{

            toast.error(response.data.message)

        }


    }

    catch(error){

        console.log(error.message)

    }

}
    // ==========================
    // CHANGE PASSWORD
    // ==========================
    const passHandler = async(e)=>{


        e.preventDefault()



        const token = localStorage.getItem("admin_token")



        if(newPass===cnfNewPass){



            const sendPassword={


                token:token,

                currentPassword:currentPass,

                newPassword:newPass


            }



            const response = await axios.post(

                `${process.env.REACT_APP_API_URL}/change-password`,

                sendPassword

            )





            if(response.data.success){


                toast.success(response.data.message)


            }

            else{


                toast.error(response.data.message)


            }





            setCnfNewPass("")

            setCurrentPass("")

            setNewPass("")




        }


        else{


            toast.error(

            "New Password and Confirm New Password not matched!!!"

            )


        }



    }
    useEffect(()=>{


        profileDataApi()


    },[])

  return (
<div className="admin-layout">

<Sidebar />

<div className="admin-main">

<Header />

<section className="admin-content">

<ol className="breadcrumb admin-breadcrumb">

<li>

<a 
onClick={() => navigate('/admin/dashboard')} 
style={{ cursor:'pointer', color:'#4f46e5' }}
>
Dashboard

</a>

</li>
<li className="active">
My Profile
</li>


</ol>

<div className="admin-card">


<div className="profile-hero">
<div className="profile-avatar-lg">
<img

style={{
width:"118px",
height:"118px",
borderRadius:"28px"
}}

src={img}

alt=""

/>


</div>

<div className="profile-meta">


<h3>

{profileData.first_name} {profileData.last_name}

</h3>


<p>

{profileData.role} • {profileData.email}

</p>



<p>

<i className="fa fa-calendar"/>

{
profileData?.createdAt

?

format(new Date(profileData.createdAt),"dd-MM-yyyy")

:

"Loading..."

}


</p>


</div>





<div style={{marginLeft:'auto'}}>


<a 

href="#profileForm"

className="btn admin-btn-primary"

>


<i className="fa fa-pencil"/>

Edit Profile


</a>


</div>


</div>


</div>






<div className="row">



<div className="col-md-7">



<div className="admin-card" id="settings">


<h4 className="form-section-title">

Profile Details

</h4>





<form 

id="profileForm"

noValidate=""

onSubmit={profileUpdate}

>



<div className="row">






<div className="col-md-6">


<div className="form-group">


<label>
First Name
</label>



<input


type="text"

className="form-control admin-form-control"


name="first_name"


value={editData.first_name}


onChange={handleChange}



/>


<div className="validation-message">

Full Name is required.

</div>



</div>


</div>








<div className="col-md-6">


<div className="form-group">


<label>
Last Name
</label>



<input


type="text"


className="form-control admin-form-control"


name="last_name"


value={editData.last_name}


onChange={handleChange}



/>



<div className="validation-message">

last Name is required.

</div>



</div>


</div>









<div className="col-md-6">


<div className="form-group">


<label>
Email Address
</label>



<input


type="email"


className="form-control admin-form-control"


value={profileData.email}


readOnly



/>



<div className="validation-message">

Email Address is required.

</div>


</div>


</div>









<div className="col-md-6">


<div className="form-group">


<label>
Mobile Number
</label>



<input


type="text"


className="form-control admin-form-control"


name="mobile"


value={editData.mobile}


onChange={handleChange}



/>



<div className="validation-message">

Mobile Number is required.

</div>


</div>


</div>

<div className="col-md-6">


<div className="form-group">


<label>
chose the image
</label>

<input

type="file"

className="form-control"

onChange={(e)=>{

setImage(e.target.files[0])

}}

/>

<div className="validation-message">

image is required.

</div>


</div>


</div>









<div className="col-md-6">


<div className="form-group">


<label>
Role
</label>

<input


type="text"


className="form-control admin-form-control"


value={profileData.role}


readOnly


style={{
background:'#f3f4f6',
cursor:'not-allowed'
}}

/>

</div>


</div>
<div className="col-md-12">


<div className="form-group">


<label>
Address
</label>



<textarea


className="form-control"


name="address"


value={editData.address}


onChange={handleChange}


rows={4}



/>
<div className="validation-message">

Address is required.

</div>


</div>


</div>







</div>





<button 

type="submit"

className="btn admin-btn-primary"

>


<i className="fa fa-save"/>

Update Profile


</button>





</form>



</div>



</div>







<div className="col-md-5">


<div className="admin-card" id="change-password">



<h4 className="form-section-title">

Change Password

</h4>






<form 

id="passwordForm"

noValidate=""

onSubmit={passHandler}

>





<div className="form-group">


<label>
Current Password
</label>


<span style={{color:"red"}}>

*

</span>



<input


className="form-control admin-form-control"


type="password"


required


value={currentPass}


onChange={(e)=>setCurrentPass(e.target.value)}



/>


</div>







<div className="form-group">


<label>
New Password
</label>


<span style={{color:"red"}}>

*

</span>



<input


className="form-control admin-form-control"


type="password"


required


value={newPass}


onChange={(e)=>setNewPass(e.target.value)}



/>



</div>








<div className="form-group">


<label>
Confirm New Password
</label>


<span style={{color:"red"}}>

*

</span>




<input


className="form-control admin-form-control"


type="password"


required


value={cnfNewPass}


onChange={(e)=>setCnfNewPass(e.target.value)}



/>



</div>






<button 

type="submit"

className="btn admin-btn-primary btn-block"

>


<i className="fa fa-lock"/>


Update Password


</button>




<ToastContainer />




</form>



</div>



</div>





</div>




</section>



</div>


</div>
)}