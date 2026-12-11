import React, { useState } from 'react'
import { Link, replace, useNavigate } from 'react-router-dom'
import API from '../services/apiConfig';
import LoadingSpinner from '../common ui/LoadingSpinner';

function AddContact() {
  let[contact,setContact]=useState({
    name:"",
    email:"",
    photo:"",
    mobile:"",
    designation:"",
    company:"",
    group:""
  });
  let navigate=useNavigate()
let[loading,setLoading]=useState(false)
  function handleChange(e){
    // console.log(e);
    let {name,value}=e.target;
    console.log(name , value);
    
    
    setContact((prevContact)=>({
      ...prevContact,
      [name]:value
    }))
  }

  async function createContact(e){
     e.preventDefault();
     setLoading(true)
     try{
        let resp=await API.post("/contacts",contact);
        console.log(resp);
        navigate("/")
        
     }catch{
      console.log("error unable to create");
      
     }
  }
  

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col">
            <p className='h3 text-primary p-2'>Create Contact</p>
          </div>
        </div>
        <div className="row">
           <div className="col-4">
           <form action="" onSubmit={createContact}>
              <div className="mb-2">
                 <input type="text" name="name" id="" className="form-control" placeholder='Name' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="text" name="photo" id="" className="form-control" placeholder='Photo' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="tel" name="mobile" id="" className="form-control" placeholder='Mobile' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="email" name="email" id="" className="form-control" placeholder='Email' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="text" name="company" id="" className="form-control" placeholder='Company' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="text" name="designation" id="" className="form-control" placeholder='Designation' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input type="text" name="group" id="" className="form-control" placeholder='Group' onChange={handleChange}/>
              </div>
              <div className="mb-2">
                 <input className='btn btn-primary' type="submit" value="Create" />
                 <Link to={"/"} className='btn btn-dark ms-2'>Cancel</Link>
              </div>

           </form>
           </div>
           <div className="col">
              <img src="" alt="" />
           </div>
        </div>
      </div>
    </>
  )
}

export default AddContact

