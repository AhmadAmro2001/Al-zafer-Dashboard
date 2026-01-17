import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useRef, useState } from "react";
import { UserTokenContext } from "../../Context/UserTokenContext";
export default function NewsInfo() {
  const [posts, setPosts] = useState([]);
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  let { token } = useContext(UserTokenContext);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    getNewsInfo();
  }, [isDeleting]);

  const addFiles = (incoming) => {
    const arr = Array.from(incoming || []);
    const images = arr.filter((f) => f.type.startsWith("image/"));
    setFiles((prev) => [...prev, ...images]); // append
  };

  const handleChange = (e) => {
    addFiles(e.target.files);
    e.target.value = ""; // allow selecting same file again later
  };

  const removeFile = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  async function getNewsInfo() {
    // setIsLoading(true);
    await axios
      .get("https://el-zafer-backend.onrender.com/admin/get-news")
      .then((res) => {
        let { data } = res;
        setPosts(data.data);
        console.log(posts);
      })
      .catch((err) => {
        console.log(err);
      })
      
  }

  async function addNewPost(formData){
      setIsLoading(true);
      console.log(formData);

//       for (const [k, v] of formData.entries()) {
//   console.log(k, v);
// }


      if (!token) {
          throw new Error("No access token found. Please login again.");
        }
      await axios.post('https://el-zafer-backend.onrender.com/admin/add-news', formData, {
          headers: {
              accesstoken: token,
          },
      })
      .then((res) => {
            let {data} = res;

            if(data.message == "Post added successfully !"){
                setIsLoading(false);
                getNewsInfo();
            }
            else{
                // grb tany
            }
        })
        .catch((err) => {
                // setApiError(err.response.data.message)
                setIsLoading(false)
                console.log("STATUS:", err.response?.status);
                console.log("DATA:", err.response?.data); 
            })
  }


  const deletePost = async (ids) => {
    setIsDeleting(true);
    // console.log(ids);
    

    await axios
      .post(
        `https://el-zafer-backend.onrender.com/admin/delete-news`,
        { ids },
        {
          headers: {
            accesstoken: token,
          },
        }
      )
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  const formik = useFormik({
    initialValues: {
      title: "",
      content: "",
    },
    onSubmit: (values) => {
    const fd = new FormData();
    fd.append("title", values.title);
    fd.append("content", values.content);

    files.forEach((file) => fd.append("images", file)); // key name: images

    addNewPost(fd);
  },
    
  });

  return (
    <>
      <div className="mt-52 ">
        <div className="flex justify-around align-middle">
          <div className="w-[40%]">
            <h1 className="text-red-700 text-3xl font-bold mb-5">
              Latest News
            </h1>
            {posts.map((post , index) => {
              return (
                <>
                  <div key={index} className="mb-5">
                    <h1 className="text-xl font-semibold">{post.title}</h1>
                    <p>{post.content}</p>
                    <button
                    onClick={() => deletePost(post.id)}
                    className="border-0 rounded text-white px-5 py-2 bg-red-600 mt-2"
                  >
                    Delete
                  </button>
                  </div>
                </>
              );
            })}
          </div>
          <div className="w-[35%]">
            <h1 className="text-red-700 text-3xl font-bold mb-5">
              Add New Post
            </h1>
            <form action="" onSubmit={formik.handleSubmit} className="flex flex-col">
              <label htmlFor="title" className="mb-2 text-xl font-semibold">
                Title
              </label>
              <input
                type="text"
                name="title"
                id="title"
                className="border border-gray-300 rounded p-2 mb-3"
                placeholder="title"
                value={formik.values.title}
                onChange={formik.handleChange}
              />
              <label htmlFor="content" className="mb-2 text-xl font-semibold">
                Content
              </label>
              <textarea
                type="text"
                name="content"
                id="content"
                className="border border-gray-300 rounded p-2 mb-3"
                placeholder="content"
                value={formik.values.content}
                onChange={formik.handleChange}
              />
              <label htmlFor="images" className="mb-2 text-xl font-semibold">
                Images
              </label>
              <div>
                {/* The styled dropzone */}
                <div
                  onClick={() => inputRef.current?.click()}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  style={{
                    border: `2px dashed ${isDragging ? "#2563eb" : "#9ca3af"}`,
                    background: isDragging ? "#eff6ff" : "#f9fafb",
                    borderRadius: 14,
                    padding: 24,
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "0.2s",
                    userSelect: "none",
                  }}
                >
                  <div
                    style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}
                  >
                    Drag & drop images here
                  </div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>
                    or click to upload (multiple)
                  </div>
                </div>

                <input
                  ref={inputRef}
                  id="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleChange}
                  style={{ display: "none" }}
                />

                {files.length > 0 && (
                  <div
                    style={{
                      marginTop: 12,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    {files.map((file, idx) => {
                      const previewUrl = URL.createObjectURL(file);

                      return (
                        <div
                          key={`${file.name}-${idx}`}
                          style={{
                            position: "relative",
                            width: 120,
                            height: 120,
                            borderRadius: 12,
                            overflow: "hidden",
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <img
                            src={previewUrl}
                            alt={file.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(idx);
                            }}
                            aria-label="Remove image"
                            style={{
                              position: "absolute",
                              top: 6,
                              right: 6,
                              width: 26,
                              height: 26,
                              borderRadius: 999,
                              border: "none",
                              cursor: "pointer",
                              background: "rgba(0,0,0,0.65)",
                              color: "white",
                              fontSize: 16,
                              lineHeight: "26px",
                            }}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="border-0 main-gradient text-white mt-5 p-3 rounded-xl"
              >
                {isLoading ? (
                  <i className="fa fa-spinner fa-spin mx-3 text-white text-2xl"></i>
                ) : (
                  "Submit"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
