import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import API from '../services/apiConfig';

function EditContact() {
  let {id}=useParams();
  console.log("id", id);
  let navigate=useNavigate()
  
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


  async function updateContact(e){
    e.preventDefault()
    setLoading(true);
    
       let resp=await API.put(`/contacts/${id}`,contact);
    try{
      if(resp.status===200){
       console.log(resp);
       navigate("/");
      }
       
    }catch{
       console.log("error",resp);
       
    }
  }

  async function handleChange(e){
      let {value,name}=e.target;
      setContact(prevContact=>({
        ...prevContact,
        [name]:value
      }))
  }

  console.log("contact details",contact);
  
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col">
            <p className='h3 text-success p-2'>Edit Contact</p>
          </div>
        </div>
        <div className="row">
           <div className="col-4">
           <form action="" onSubmit={updateContact}>
              <div className="mb-2">
                 <input type="text" name="name" value={contact.name} id="" onChange={handleChange} className="form-control" placeholder='Name'/>
              </div>
              <div className="mb-2">
                 <input type="text" name="photo" value={contact.photo} id="" onChange={handleChange} className="form-control" placeholder='Photo'/>
              </div>
              <div className="mb-2">
                 <input type="tel" name="mobile" id="" value={contact.mobile} onChange={handleChange} className="form-control" placeholder='Mobile' />
              </div>
              <div className="mb-2">
                 <input type="email" name="email" id="" value={contact.email} onChange={handleChange} className="form-control" placeholder='Email' />
              </div>
              <div className="mb-2">
                 <input type="text" name="company" id="" value={contact.company} onChange={handleChange} className="form-control" placeholder='Company' />
              </div>
              <div className="mb-2">
                 <input type="text" name="designation" value={contact.designation} onChange={handleChange} id="" className="form-control" placeholder='Designation'/>
              </div>
              <div className="mb-2">
                 <input type="text" name="group" id="" value={contact.group} onChange={handleChange} className="form-control" placeholder='Group' />
              </div>
              <div className="mb-2">
                 <input className='btn btn-primary' type="submit" value="Edit" />
                 <Link to={"/"} className='btn btn-dark ms-2'>Cancel</Link>
              </div>

           </form>
           </div>
           <div className="col">
              <img style={{height:"250px",width:"250px", borderRadius:"50%"}} src={contact.photo} alt={contact.name} />
           </div>
        </div>
      </div>
    </>
  )
}

export default EditContact