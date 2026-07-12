import React from 'react'
import CustomerAdd from './pages/CustomerAdd'
import {Provider} from 'react-redux'
import {store} from './store'
import CustomerView from './pages/CustomerView'
export default function App() {
  return (
    <Provider store={store}>
      <>
        <CustomerAdd/>
        <CustomerView/>
      </>
    </Provider>
    
  )
}
