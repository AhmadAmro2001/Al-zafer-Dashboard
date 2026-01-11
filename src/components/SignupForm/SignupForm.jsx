import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as Yup from 'yup';
import axios from 'axios';

export default function SignupForm() {
    
  let[apiError,setApiError] = useState(null)
  let[isLoading,setIsLoading] = useState(null)
  let navigate = useNavigate();


  function register(formValue){
      setApiError(null);
      setIsLoading(true);
      axios.post('https://el-zafer-backend.onrender.com/admin/add-admin', formValue)
        .then((res) => {
            let {data} = res;

            if(data.message == "Admin created successfully"){
                navigate('/login')
            }
            else{
                // grb tany
            }
        })
        .catch((err) =>{
            setApiError(err.response.data.message)
            setIsLoading(false)
        })
  }

  let myForm = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: ""
        },
        validationSchema: Yup.object({
            name: Yup.string().min(3, "not less than 3").max(10, "not more than 10").required("Required"),
            email: Yup.string().email("invalid email").required("Required"),
            password: Yup.string().required("Required"),
            
        }),
        onSubmit: register
  })

  return <>
       <div className='max-w-lg mx-auto mt-48'>
        <form  onSubmit={myForm.handleSubmit}  >
          <h1 className='text-center py-4 text-3xl font-semibold'><span className='text-red-700' >Sign Up</span> as an Admin </h1>
          <div className='mb-5'>
            <label htmlFor="name" className='block mb-2 text-xl font-medium text-gray-900 dark:text-white'>Name</label>
            <input type="text" name='name'  id='name' onBlur={myForm.handleBlur} onChange={myForm.handleChange} value={myForm.values.name} className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500 dark:shadow-sm-light" placeholder="Enter your email"/>
          </div>
          {myForm.errors.name && myForm.touched.name?<div className="p-4 mb-4 text-sm text-red-50 rounded-lg bg-red-500 dark:bg-gray-800 dark:text-red-400" role="alert">
                    <span className="font-medium">{myForm.errors.name}</span> 
                </div> : null}
          <div className='mb-5'>
            <label htmlFor="email" className='block mb-2 text-xl font-medium text-gray-900 dark:text-white' >Email</label>
            <input type="email" name='email'  id='email'  onBlur={myForm.handleBlur} onChange={myForm.handleChange} value={myForm.values.email} className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500 dark:shadow-sm-light" placeholder="Enter your email"/>
          </div>
          {myForm.errors.email && myForm.touched.email ? <div className="p-4 mb-4 text-sm text-red-50 rounded-lg bg-red-500 dark:bg-gray-800 dark:text-red-400" role="alert">
                    <span className="font-medium">{myForm.errors.email}</span>
                </div> : null}
          <div>
            <label htmlFor="password" className='block mb-2 text-xl font-medium text-gray-900 dark:text-white' >Password</label>
            <input type="password" name='password'  id="password" onBlur={myForm.handleBlur} onChange={myForm.handleChange} value={myForm.values.password} className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-green-500 dark:focus:border-green-500 dark:shadow-sm-light" placeholder="Enter your password"/>
          </div>
          {myForm.errors.password && myForm.touched.password ? <div className="p-4 mb-4 text-sm text-red-50 rounded-lg bg-red-500 dark:bg-gray-800 dark:text-red-400" role="alert">
                    <span className="font-medium">{myForm.errors.password}</span>
                </div> : null}

          <div className="mt-5 flex justify-center ">

                    <button type="submit" disabled={isLoading} className="text-white bg-red-700 hover:bg-red-500 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-10 py-3.5 text-center">
                        {isLoading ? <i className='fa fa-spinner fa-spin mx-3 text-white text-2xl'></i> : 'Register'}
                    </button>
                </div>
        </form>
      </div>
    </>
}
