 import { createRoot } from 'react-dom/client'
import './index.css'
import SignUp from './SignUp.jsx'
import Login from './Login.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <SignUp />
    <Login />
  </>
)
