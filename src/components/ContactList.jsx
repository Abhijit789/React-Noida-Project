import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/apiConfig';
import LoadingSpinner from '../common ui/LoadingSpinner';

function ContactList() {
    let [contacts,setContacts]=useState([]);
    let [loading,setLoading]=useState(false);
    let navigate=useNavigate()

    async function getContacts(){
        try{

            let resp=await API.get("/contacts");
            if(resp.status===200){
            console.log("response",resp);
            
            setContacts(resp.data)
            setLoading(false)

            }else{
                throw Error("Data is not found")
            }
        }catch{
            console.log("error");
            
        }
    }

    async function deleteContact(id){

        setLoading(true);
        let resp=await API.delete(`/contacts/${id}`);
        try{
            if(resp.statusText==="OK"){
                alert(`This contact ${id} is successfuly deleted`)
                
                 setContacts((prevContacts) =>
                prevContacts.filter((contact) => contact.id !== id)
            );
            }
        }catch{
            console.log(resp.statusText);
            
        }
    }

    useEffect(()=>{
        setLoading(true)
       let apiDebounce=setTimeout(()=>{
         getContacts()
       },1000);

       return ()=>{
        clearTimeout(apiDebounce)
       }
    },[])
  return (
    <>
     <div className="container">
         <div className="row">
             <div className="col">
                 <p className='h3 text-primary py-3'>Contact List 
                    <Link to={"/addcontact"} className='btn btn-primary ms-2'>
                      <i className='fa fa-plus-circle'></i>
                    </Link>
                 </p>
                 <p className='fst-italic'>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur veniam amet sed tenetur nisi laboriosam, officiis sit alias natus ullam! Recusandae pariatur rerum unde, doloremque magni consequuntur vero ipsam aliquid.
                 </p>

             </div>
         </div>
         <div className="row">
            <div className="col-4">
            <input type="search" name="" id="" className='form-control' placeholder='Search' />
            </div>
         </div>
         <div className="row my-4 d-flex  flex-wrap gap-4">
            {
                loading?<LoadingSpinner/>:contacts.length>0?contacts.map(contact=>{
                    return <div className="col-md-5">
                     <div className="card p-1">
                         <div className="row d-flex align-items-center flex-wrap">
                            <div className="col-3">
                                <img src={contact.photo}  style={{height:"150px",width:"150px"}} alt="" className="card-img img-fluid" />
                            </div>
                            <div className="col-7">
                                <ul className='list-group'>
                                    <li className='list-group-item'>Name : {contact.name}</li>
                                    <li className='list-group-item'>Mobile :{contact.mobile}</li>
                                    <li className='list-group-item'>Email :{contact.email}</li>
                                </ul>
                            </div>
                            <div className="col-1 d-flex flex-column flex-wrap gap-1">
                                <Link to={`/editcontact/${contact.id}`} className='btn btn-primary'><i className='fa fa-pen'></i></Link>
                                <Link  to={`/viewcontact/${contact.id}`} className='btn btn-warning'><i className='fa fa-eye'></i></Link>
                                <button className='btn btn-danger' onClick={()=>{deleteContact(contact.id)}}><i className='fa fa-trash'></i></button>
                            </div>
                         </div>
                     </div>
                </div>
                }):<h2 className='text-center fw-bold'>No Contacts Avaiable</h2>
            }
         </div>
     </div>
    </>
  )
}

export default ContactList