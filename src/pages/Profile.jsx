import React, { useContext, useEffect, useState } from "react";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-toastify";
import { addBook, getSoldBooks } from "../services/AllApi";
import EditProfile from "../components/EditProfile";
import Header from "../components/Header";
import { AuthContext } from "../context/AuthContext";


const Profile = () => {
  const [sellBookFlag, setSellBookFlag] = useState(true);
  const [bookStatusFlag, setBookStatusFlag] = useState(false);
  const [purchaseFlag, setPurchaseFlag] = useState(false);

  const [soldBookData,setSoldBookData] = ([])

     const {token} = useContext(AuthContext)

  const [uploadedImage, setUploadedImage] = useState(null);

  const [preview, setPreview] = useState(
    "https://content.hostgator.com/img/weebly_image_sample.png"
  );

   const [userData,setUserData] = useState([])
   
  const [previewList, setPreviewList] = useState([]);

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    price: 0,
    abstract: "",
    noOfPages: 0,
    imageURL: "",
    uploadedImages: [],
    discountPrice: 0,
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
  });

  const loadProfileData =()=>{
    let userDetails = localStorage.getItem('user')

    userDetails = JSON.parse(userDetails)

    setUserData(userDetails)
  }

  useEffect(()=>{
    loadProfileData();
     getSoldBooksList()

  },[])

  const handleuploadedImage = (e) => {
    console.log(e.target.files[0]);

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    setPreview(URL.createObjectURL(e.target.files[0]));
    if (previewList.length <= 2) {
      setPreviewList([...previewList, URL.createObjectURL(e.target.files[0])]);
    }
  };

  const onAddBookClick = async () => {
    try {
      if (
        bookData.title == "" ||
        bookData.ISBN == "" ||
        bookData.abstract == "" ||
        bookData.author == "" ||
        bookData.category == "" ||
        bookData.discountPrice == 0 ||
        bookData.imageURL == "" ||
        bookData.language == "" ||
        bookData.noOfPages == 0 ||
        bookData.price == 0 ||
        bookData.publisher == "" ||
        bookData.uploadedImages == []
      ) {
        toast.warning("please fill the form");
      } else {
        //  procced to api call
        //  create new form data to handle file uploads 
        let reqBody = new FormData();

        // loops through the bookdata obj to access all the keys(title,price etc...)

        for (let key in bookData) {
          if (key != "uploadedImages") {
            reqBody.append(key, bookData[key])
          } else {
            bookData.uploadedImages.forEach((eachFile) => {
              reqBody.append("uploadedImages", eachFile)
            })
          }
        }
       
      let header = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }

       let apiResponse = await addBook(reqBody,header)
       if(apiResponse.status==201){
        toast.success('Sucessfully Added the Book')
       }else{
        toast.error(apiResponse.response.data.message)
       }
      }
    

    } catch (error) {
      console.log(error)
      toast.error("Error occureed while adding book");
    }
  };

  const getSoldBooksList = async()=>{
    try {

      let header = {
        Authorization: `Bearer ${token}`
      }
      
         let apiResponse = await getSoldBooks(header)

         if(apiResponse.status==200) {
           
            setSoldBookData(apiResponse.data)

         }else{
          toast.error("apiResponse.response.data.message")
         }

    } catch (error) {

            console.log(error ) 
            toast.error("Error occured while getting sold book Details")
      
    }
  }

  return (
    <>
      <Header />
      <div className="bg-black h-52">
        <img
          className="w-60 relative rounded-full"
          src= {userData ?.profilePic}
          alt=""
        />
      </div>

      <div className="md:mx-24 mx-7">
        <div className="mt-28 flex justify-between">
          <h1 className="text-4xl">
            {userData ?.userName}
            <FontAwesomeIcon
              icon={faCircleCheck}
              style={{ color: "#B197FC" }}
            />
          </h1>
          <EditProfile/>
        </div>
       

        <p className="mt-5">
          {userData ?.bio}
        </p>
      </div>
      <div className="flex justify-center my-14">
        <div className="shadow-2xl">
          <button
            onClick={() => {
              setSellBookFlag(true);
              setBookStatusFlag(false);
              setPurchaseFlag(false);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 hover:bg-gray-300 hover:text-gray-900"
          >
            Sell Book
          </button>

          <button
            onClick={() => {
              setSellBookFlag(false);
              setBookStatusFlag(true);
              setPurchaseFlag(false);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 hover:bg-gray-300 hover:text-gray-900"
          >
            Sold Book
          </button>

          <button
            onClick={() => {
              setSellBookFlag(false);
              setBookStatusFlag(false);
              setPurchaseFlag(true);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 hover:bg-gray-300 hover:text-gray-900"
          >
            Purchase History
          </button>
        </div>
      </div>
      {sellBookFlag && (
        <div className="p-6 bg-gray-200 shadow-lg rounded-lg mx-[10%] mb-20">
          <h1 className="text-3xl font-bold mb-6 text-center">Book Details</h1>
          {/* leftt */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-4">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, title: e.target.value })
                }
                type="text"
                placeholder="Title"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, author: e.target.value })
                }
                type="text"
                placeholder="Author"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, noOfPages: e.target.value })
                }
                type="number"
                placeholder="No of Pages"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, imageURL: e.target.value })
                }
                type="text"
                placeholder="Image URL"
                className="w-full p-3 rounded bg-white shadow-sm"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, price: e.target.value })
                }
                type="number"
                placeholder="Price"
                className="w-full p-3 rounded bg-white shadow-sm"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, discountPrice: e.target.value })
                }
                type="number"
                placeholder="Discount Price"
                className="w-full p-3 rounded bg-white shadow-sm"
              />

              <textarea
                onChange={(e) =>
                  setBookData({ ...bookData, abstract: e.target.value })
                }
                placeholder="Abstract"
                className="w-full p-3 rounded bg-white shadow-sm h-28"
              />
            </div>

            <div className="flex-1 space-y-4">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, publisher: e.target.value })
                }
                type="text"
                placeholder="Publisher"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, language: e.target.value })
                }
                type="text"
                placeholder="Language"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, ISBN: e.target.value })
                }
                type="text"
                placeholder="ISBN"
                className="w-full p-3 rounded bg-white shadow-sm"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, category: e.target.value })
                }
                type="text"
                placeholder="Category"
                className="w-full p-3 rounded bg-white shadow-sm"
              />

              <label htmlFor="imgUpload">
                <img className="w-50" src={preview} alt="" />

                <input
                  className="hidden"
                  onChange={(e) => handleuploadedImage(e)}
                  type="file"
                  name=""
                  id="imgUpload"
                />
              </label>

              <div className="flex gap-2 mt-3">
                {previewList.length > 0 &&
                  previewList.map((eachPreview) => (
                    <img className="w-25" src={eachPreview} alt="" />
                  ))}

                {previewList.length > 0 && previewList.length <= 2 && (
                  <label htmlFor="imgq">
                    <img
                      className="w-25"
                      src="https://thumbs.dreamstime.com/b/add-image-line-icon-add-image-line-icon-outline-vector-sign-linear-style-pictogram-isolated-white-picture-plus-symbol-logo-103640588.jpg"
                      alt=""
                    />
                    <input
                      className="hidden"
                      onChange={(e) => handleuploadedImage(e)}
                      type="file"
                      name=""
                      id="imgq"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="flex gap-4">
              <button className=" bg-green-400 text-black px-4 py-2 rounded hover:bg-green-600 hover:text-white">
                Reset
              </button>

              <button onClick={onAddBookClick} className=" bg-green-700  text-white px-4 py-2 rounded  hover:bg-green-800  hover:text-black">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

{bookStatusFlag && (
  <div>
    {soldBookData?.length > 0 && (
      <div>
        {soldBookData.map((eachBook) => (
          <div>
            <h1>{eachBook.bookName}</h1>
            <h1>{eachBook.bookId}</h1>
          </div>
        ))}
      </div>
    )}
  </div>
)}


      {purchaseFlag && <div>Purchase History</div>}
    </>
  );
};

export default Profile;
