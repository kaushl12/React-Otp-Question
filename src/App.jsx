import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AgePage from './components/AgePage'
import OtpPage from './components/OtpPage'
import Otp2 from './components/Otp2'

function App() {
  const [count, setCount] = useState(0)
 const handleOtpSubmit = (otp) => {
    alert("Your OTP is: " + otp);
  };
  return (
    <>
       {/* <AgePage/> */}
        <OtpPage length={6} onSubmit={handleOtpSubmit} />
       
    </>
  )
}

export default App
