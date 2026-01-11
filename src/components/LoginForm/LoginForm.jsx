import React, { use, useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserTokenContext } from '../../Context/UserTokenContext'
import axios from 'axios';
import * as Yup from 'yup';
import { useFormik } from 'formik';


export default function LoginForm() {
    let [apiError, setApiError] = useState(null)
    let [isLoading, setIsLoading] = useState(null)
    let navigate = useNavigate()
    let {setToken, convertToken} = useContext(UserTokenContext)

    function login(formValue) {
        // console.log("hiiiii", formValue);
        setApiError(null);
        setIsLoading(true)
        axios.post('https://el-zafer-backend.onrender.com/admin/login-admin', formValue)
            .then((res) => {
                let { data } = res;

                if (data.message == "Admin logged in successfully") {

                    setIsLoading(false)
                    setToken(data.token)
                    window.localStorage.setItem("token", data.token)
                    convertToken()
                    navigate('/dashboard')

                }
                else {
                    // grb tany
                }
            })
            .catch((err) => {
                setApiError(err.response.data.message)
                setIsLoading(false)
            })
 }

 let myForm = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: Yup.object({
            email: Yup.string().email("invalid email").required("Required"),
            password: Yup.string().required("Required"),
        }),
        onSubmit: login
    })
  return <>
      <div className='max-w-lg mx-auto mt-48'>
        <form onSubmit={myForm.handleSubmit}>
          <h1 className='text-center py-4 text-3xl font-semibold'><span className='text-red-700' >Sign in</span> and start Now </h1>
          <div className='mb-5'>
            <label htmlFor="email" className='block mb-2 text-xl font-medium text-gray-900 dark:text-white' >Email</label>
            <input type="email" name='email' onBlur={myForm.handleBlur} onChange={myForm.handleChange} value={myForm.values.email} id='email' className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500 dark:shadow-sm-light" placeholder="Enter your email"/>
          </div>
          {myForm.errors.email && myForm.touched.email ? <div className="p-4 mb-4 text-sm text-red-50 rounded-lg bg-red-500 dark:bg-gray-800 dark:text-red-400" role="alert">
                    <span className="font-medium">{myForm.errors.email}</span>
                </div> : null}
          <div>
            <label htmlFor="password" className='block mb-2 text-xl font-medium text-gray-900 dark:text-white' >Password</label>
            <input type="password" name='password' onBlur={myForm.handleBlur} onChange={myForm.handleChange} value={myForm.values.password} id="password" className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500 dark:shadow-sm-light" placeholder="Enter your password"/>
          </div>
          {myForm.errors.password && myForm.touched.password ? <div className="p-4 mb-4 text-sm text-red-50 rounded-lg bg-red-500 dark:bg-gray-800 dark:text-red-400" role="alert">
                    <span className="font-medium">{myForm.errors.password}</span>
                </div> : null}

          <div className="mt-5 flex justify-center ">

                    <button type="submit" disabled={isLoading} className="text-white bg-red-700 hover:bg-red-500 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-10 py-5 text-center">
                        {isLoading ? <i className='fa fa-spinner fa-spin mx-3 text-white text-2xl'></i> : 'login'}
                    </button>
                </div>
        </form>
      </div>
    </>
}
