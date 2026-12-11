import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import API from '../services/apiConfig';

function ViewContact() {
  let {id}=useParams();
  console.log("id", id);
  
  let [contact,setContact]=useState({
    name:"",
    email:"",
    photo:"",
    mobile:"",
    designation:"",
    company:"",
    group:""
  });

  let [loading,setLoading]=useState(false)

  async function getContact(){
        setLoading(true)
        try{
           let resp=await API.get(`/contacts/${id}`);
           if(resp.status===200){
            setContact(resp.data)
           }else{
            throw Error("Data is not found")
           }
        }catch{
          console.log("error");
          
        }
  }

  useEffect(()=>{
    getContact();
  },[id])
  return (
    <>
     <div className="container my-2">
          <div className="row">
             <div className="col-6">
                <img style={{height:"200px",width:"220px", borderRadius:"50%"}} src={contact.photo} alt={contact.name} />
             </div>
          </div>
          <div className="row my-2">
            <div className="col-6">
               <ul className='list-group'>
                <li className='list-group-item'>Name : {contact.name}</li>
                <li className='list-group-item'>Email :{contact.email}</li>
                <li className='list-group-item'>Contact :{contact.mobile}</li>
                <li className='list-group-item'>Company :{contact.company}</li>
                <li className='list-group-item'>Designation : {contact.designation}</li>
                <li className='list-group-item'>Group : {contact.group}</li>
               </ul>
            </div>
          </div>
          <div className="row">
             <div className="col-6">
               <Link to={"/"} className='btn btn-warning my-2'>Back</Link>
             </div>
          </div>
     </div>
    
    </>
  )
}

export default ViewContact