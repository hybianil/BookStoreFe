import { loadStripe } from "@stripe/stripe-js";
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";  
import { getSingleBook, makePayment } from "../services/AllApi";
import { toast } from "react-toastify";
useParams

 


const ViewSingle = () => {

  let {id} = useParams()
  console.log(id)

  const {token} = useContext(AuthContext)
  const [bookDetail,setBookDetail] = useState({})

    useEffect(()=>{
      getBookDetails()
    },[])
  

  const getBookDetails = async ()=>{
    try {

      let header = {
        Authorization: `Bearer ${token}`
      }
      let apiResponse = await getSingleBook(id,header)
      console.log(apiResponse.data)
      if (apiResponse.status == 200 ) {
        setBookDetail(apiResponse.data);
        setImageArray(apiResponse.data.uploadedImages)
      }
      
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong getting book details")
      
    }
  }

  const onBuyClick = async()=>{
    const stripe = await loadStripe('pk_test_51SmPz2AO1GRnO4vWlsDTFRxJSmxWyioznFrO4DwOukNedgF6BT3zyUz91Td8SxXCR6zlscWm8zjcRIt9C5cYI6ae00HuG5bot9')

  
    let header = {
      Authorization : `Bearer ${token}`
    }

    let reqBody = {
      bookId:bookDetail._id,
      bookName:bookDetail.title,
      bookDesc:bookDetail.abstract,
      sellerMail:bookDetail.userMail,
      bookImage:bookDetail.imageURL,
      price:bookDetail.price,
      discountPrice:bookDetail.discountPrice,
    }
     
    let apiResponse = await makePayment(reqBody,header)

    if(apiResponse.status == 200){
      let session = apiResponse.data.session
      window.location.href = session.url
      

    }else{
      toast.error(apiResponse.response.data.message)
    }

  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-white">
      <div className="flex flex-col md:flex-row items-start justify-center bg-white p-10 rounded-md shadow-md w-[90%] max-w-[1600px]">
        
        <div className="flex justify-center w-102 h-100 mb-100">
          <img
            src="https://cdn.kobo.com/book-images/11cc59b5-7b19-40e3-8d8a-de1538cfa5e7/1200/1200/False/deep-work-1.jpg"
            alt="Book"
          />
        </div>

        <div className="flex flex-col text-center text-gray-900 w-full md:w-2/3 px-6">
          <h2 className="text-3xl font-serif font-medium mb-2">deep work</h2>
          <p className="text-blue-600 text-lg mb-4">- demo</p>

          <div className="flex justify-between text-left text-[18px] mt-2 mb-8 px-10">
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Publisher :</span> demo
              </p>
              <p>
                <span className="font-semibold">Seller Mail :</span> demo@gmail.com
              </p>
              <p>demo</p>
            </div>

            <div className="space-y-2">
              <p>
                <span className="font-semibold">Language :</span> demo
              </p>
              <p>
                <span className="font-semibold">Real Price :</span> $ 34
              </p>
              <p>
                <span className="font-semibold">No. of pages :</span> 123
              </p>
              <p>
                <span className="font-semibold">ISBN :</span> 354654
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <Link to={"/Allbooks"} className="bg-blue-800 text-white text-lg px-6 py-2 rounded-md shadow-md hover:bg-blue-900 transition duration-200">
              Back
            </Link>
            <button onClick={onBuyClick} className="bg-green-700 text-white text-lg px-6 py-2 rounded-md shadow-md hover:bg-green-800 transition duration-200">
              Buy 
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewSingle;
