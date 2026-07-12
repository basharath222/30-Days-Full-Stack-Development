import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { removeCustomer } from '../slices/CustomerSlice'
export default function CustomerView() {
    const customers = useSelector((state)=>state.customers)
    const dispatch = useDispatch()
    function deleteCustomer(name){
      dispatch(removeCustomer(name))
    }
  return (
    <>
    <ul>
        {customers.map((customer,ind)=>{
            return <li key={ind}>{customer} <button onClick={()=>deleteCustomer(ind)}>remove</button></li>
        })}
    </ul>
    </>
  )
}
