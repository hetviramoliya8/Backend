import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './component/Register'
import Login from './component/Login'
import Dashboard from './component/Dashbord'
import Profile from './component/Profile'
import ChangePass from './component/Changepass'
import ForgetPass from './component/Forgetpass'
import VerifyPass from './component/Verifypass'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={Register} />
        <Route path="/login" Component={Login} />
        <Route path="/dashboard" Component={Dashboard} />
        <Route path="/profile" Component={Profile} />
        <Route path="/changePass" Component={ChangePass} />
        <Route path="/forgetPass" Component={ForgetPass} />
        <Route path="/verifyPass" Component={VerifyPass} />
      </Routes>
    </BrowserRouter>
  )
}