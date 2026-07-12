import React , {useState,useEffect} from 'react'

export default function useLocalStorage(key,initialval) {
  const [name,setName] = useState(localStorage.getItem(key)?localStorage.getItem(key):initialval)

    useEffect(()=>{
        localStorage.setItem(key,name)
    },[name,key])

    return [name,setName]
}
