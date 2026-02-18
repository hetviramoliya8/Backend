import axios from 'axios'
import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

export default function ChangePass() {
    const navigate = useNavigate()

    const [formdata, setFormdata] = useState({})
    const token = localStorage.getItem("token");

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (formdata.newPass == formdata.confirmPass) {
            await axios.post("http://localhost:1234/changePass", formdata, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }).then((res) => {
                localStorage.removeItem("token")
                navigate("/")
            })
        }else{
            alert("New pass and confirm pass must be same")
        }
    }
    return (
        <>
          <form
  onSubmit={handleSubmit}
  className="max-w-md mx-auto mt-32 bg-white shadow-lg rounded-xl p-8 space-y-6"
>
  <h2 className="text-2xl font-semibold text-center text-gray-700">
    Change Password
  </h2>

  {/* Old Password */}
  <div className="relative">
    <input
      type="password"
      name="oldPass"
      onChange={handleChange}
      id="oldPass"
      className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:border-indigo-500 focus:outline-none"
      placeholder=" "
      required
    />
    <label
      htmlFor="oldPass"
      className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
      peer-placeholder-shown:top-2 peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400
      peer-focus:-top-4 peer-focus:text-sm peer-focus:text-indigo-500"
    >
      Old Password
    </label>
  </div>

  {/* New Password */}
  <div className="relative">
    <input
      type="password"
      name="newPass"
      onChange={handleChange}
      id="newPass"
      className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:border-indigo-500 focus:outline-none"
      placeholder=" "
      required
    />
    <label
      htmlFor="newPass"
      className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
      peer-placeholder-shown:top-2 peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400
      peer-focus:-top-4 peer-focus:text-sm peer-focus:text-indigo-500"
    >
      New Password
    </label>
  </div>

  {/* Confirm Password */}
  <div className="relative">
    <input
      type="password"
      name="confirmPass"
      onChange={handleChange}
      id="confirmPass"
      className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:border-indigo-500 focus:outline-none"
      placeholder=" "
      required
    />
    <label
      htmlFor="confirmPass"
      className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
      peer-placeholder-shown:top-2 peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400
      peer-focus:-top-4 peer-focus:text-sm peer-focus:text-indigo-500"
    >
      Confirm Password
    </label>
  </div>

  <button
    type="submit"
    className="w-full bg-indigo-600 text-white py-2.5 rounded-lg 
    hover:bg-indigo-700 transition duration-300"
  >
    Update Password
  </button>
</form>

        </>
    )
}