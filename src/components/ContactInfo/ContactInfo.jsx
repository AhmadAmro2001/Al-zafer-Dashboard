import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useState } from "react";
import * as Yup from "yup";
import { UserTokenContext } from "../../Context/UserTokenContext";
export default function ContactInfo() {
  const [jeddahEmails, setJeddahEmails] = useState([]);
  const [riyadhEmails, setRiyadhEmails] = useState([]);
  const [dammamEmails, setDammamEmails] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [type, setType] = useState("");
  const [place, setPlace] = useState("");
   let { token } = useContext(UserTokenContext);
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  
  useEffect(() => {
    getContactInfo();
  }, [isDeleting]);

  const deleteEmail = async (ids) => {
    setIsDeleting(true);

    await axios
      .post(
        `https://el-zafer-backend.onrender.com/admin/remove-email-contact`,
        { ids }
      )
      .finally(() => {
        setIsDeleting(false);
      });
  };

  function getContactInfo() {
    axios
      .get("https://el-zafer-backend.onrender.com/admin/get-emails")
      .then((res) => {
        let { data } = res;
        // console.log(data.jeddahEmails);

        setJeddahEmails(data.jeddahEmails);
        setRiyadhEmails(data.riyadhEmails);
        setDammamEmails(data.dammamEmails);
      })
      .catch((err) => {
        console.log(err);
      });
  }



  // adding new email
  async function addContact(formValue){
      setApiError(null);
      setIsLoading(true);
      // token = window.localStorage.getItem("token");
      console.log(formValue);
      // const token = localStorage.getItem("token"); // ✅ define it

  if (!token) {
    throw new Error("No access token found. Please login again.");
  }
      
    await axios.post(
      'https://el-zafer-backend.onrender.com/admin/add-email-contact',
      formValue ,
      {
        headers: {
          accesstoken: token,
        },
      })
        .then((res) => {
            let {data} = res;

            if(data.message == "email added successfully !"){
                setIsLoading(false);
                getContactInfo();
            }
            else{
                // grb tany
            }
        })
        .catch((err) => {
                setApiError(err.response.data.message)
                setIsLoading(false)
                console.log("STATUS:", err.response?.status);
                console.log("DATA:", err.response?.data); 
            })
  }

  
let myForm = useFormik({
    initialValues: {
        email: "",
        type: "",
        place: "",
        order: "",
    },
    validationSchema: Yup.object({
                email: Yup.string().required("Required"),
                type: Yup.string().required("Required"),
                place: Yup.string().required("Required"),
                order: Yup.string().required("Required"),
                
            }),
    onSubmit: addContact,
});


  return (
    <>
      <div className="mt-52 flex justify-around">
        <div className="w-[40%]">
          <h1 className="text-3xl font-semibold mb-3">
            Jeddah Emails and Phones
          </h1>
          {jeddahEmails.map((item) => {
            return (
              <>
                <div className="flex justify-between ">
                  <p className="mb-4">{item.email}</p>
                  <p className="">{item.type}</p>
                  <p>{item.order}</p>

                  <button
                    onClick={() => deleteEmail(item.id)}
                    className="border-0 rounded text-white px-2 bg-red-600"
                  >
                    Delete
                  </button>
                </div>
                <div className=" border border-gray-300  "></div>
              </>
            );
          })}
          <h1 className="text-3xl font-semibold mb-3">
            Dammam Emails and Phones
          </h1>
          {dammamEmails.map((item) => {
            return (
              <>
                <div className="flex justify-between ">
                  <p className="mb-4">{item.email}</p>
                  <p className="">{item.type}</p>
                  <p>{item.order}</p>
                  <button
                    onClick={() => deleteEmail(item.id)}
                    className="border-0 rounded text-white px-2 bg-red-600"
                  >
                    Delete
                  </button>
                </div>
                <div className=" border border-gray-300  "></div>
              </>
            );
          })}
          <h1 className="text-3xl font-semibold mb-3">
            Riyadh Emails and Phones
          </h1>
          {riyadhEmails.map((item) => {
            return (
              <>
                <div className="flex justify-between ">
                  <p className="mb-4">{item.email}</p>
                  <p className="">{item.type}</p>
                  <p>{item.order}</p>
                  <button
                    onClick={() => deleteEmail(item.id)}
                    className="border-0 rounded text-white px-2 bg-red-600"
                  >
                    Delete
                  </button>
                </div>
                <div className=" border border-gray-300  "></div>
              </>
            );
          })}
        </div>
        <div className="w-[30%]">
          <form onSubmit={myForm.handleSubmit} className="flex flex-col">
            <label className="mb-2 text-xl font-semibold" htmlFor="email">
              Email or Phone
            </label>
            <input
              type="text"
              placeholder="Email"
              id="email"
              onChange={myForm.handleChange} value={myForm.values.email}
              className="border border-gray-300 rounded p-2 mb-3"
            />

            <label className="mb-2 text-xl font-semibold" htmlFor="type">
              Type
            </label>
            <select
              onChange={myForm.handleChange}
               value={myForm.values.type}
              name="type"
              id="type"
              // onChange={(e) => setType(e.target.value)}
              className="border border-gray-300 rounded p-2 mb-3"
            >
              <option value="" disabled>
                Select type
              </option>
              <option value="phone">Phone</option>
              <option value="email">Email</option>
            </select>

            <label className="mb-2 text-xl font-semibold" htmlFor="place">
              Place
            </label>
            <select
              value={myForm.values.place}
              name="place"
              onChange={myForm.handleChange}
              className="border border-gray-300 rounded p-2 mb-3"
            >
              <option value="" disabled>
                Select Place
              </option>
              <option value="jeddah">Jeddah</option>
              <option value="dammam">Dammam</option>
              <option value="riyadh">Riyadh</option>
            </select>

            <label className="mb-2 text-xl font-semibold" htmlFor="order">
              Order
            </label>
            <input
              type="number"
              
              name="order"
              onChange={myForm.handleChange}
              value={myForm.values.order}
              placeholder="number"
              className="border border-gray-300 rounded p-2 mb-3"
            />

            <button type="submit" disabled={isLoading} className="border-0 main-gradient text-white mt-5 p-3 rounded-xl">
              {isLoading ? <i className='fa fa-spinner fa-spin mx-3 text-white text-2xl'></i> : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
