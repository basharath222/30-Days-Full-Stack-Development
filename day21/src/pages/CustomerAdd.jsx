import React, { useState } from 'react'
import { addCustomer as addcustom } from '../slices/CustomerSlice'
import { useDispatch } from 'react-redux'
export default function CustomerAdd() {
    const [name,setName] = useState('')
    // const [customer,setCustomer] = useState([])
    const dispatch = useDispatch()
    function addCustomer(){
        if(name){
            // setCustomer((prev)=>[...prev,name])
            dispatch(addcustom(name))
            setName('')
            
        }
        
    }
  return (
    <>
    <h1>Add Customer</h1>
    <input type="text" value={name} onChange={(e)=> setName(e.target.value)}/>
    <button onClick={addCustomer}>Add Customer</button>
    
    </>
  )
}
