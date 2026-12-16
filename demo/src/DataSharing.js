import React ,{useEffect,useState} from 'react'
import axios from 'axios'
const DataSharing=()=>{
    const[storage,setStorage]=useState(
        {
            id:sessionStorage.getItem("id")||"",
            name:sessionStorage.getItem("name")||"",
            price:sessionStorage.getItem("price")||"",
            desc:sessionStorage.getItem("desc")||""

        })
    
    const handleChange=(e)=>{
       setStorage({...storage,[e.target.name]:e.target.value})
       sessionStorage.setItem(e.target.name,e.target.value)
    }
    const postData=()=>{
       axios.post('http://localhost:5000/addProduct',storage)
    }
    useEffect(()=>{
        axios.get('http://localhost:5000/addProduct')
        .then(res=>console.log(res.data))
    },[])
   
    return(
        <>
        <form onSubmit={postData}>
            <br/>
           Product Id <input name="id" onChange={handleChange} value={storage.id}/><br/>
           Product Name:<input name="name" onChange={handleChange} value={storage.name}/><br/><br/>
           Product Description <input name="desc" onChange={handleChange} value={storage.desc}/><br/><br/>
           Product price <input name="price" onChange={handleChange} value={storage.price}/><br/>
           <button type="submit">POST</button>

        </form>
        </>
    )
}
export default DataSharing;