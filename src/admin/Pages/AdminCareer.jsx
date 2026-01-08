import React, { useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { addJob, getAllJobs } from "../../services/AllApi";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";

const AdminCareer = () => {
  const [jobData, setJobData] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    getJobData();
  }, []);

  const [addJobData, setAddJobData] = useState({

    jobTitle: "",
    jobLocation: "",
    jobDescription: "",
    salary: "",
    experience: "",
    qualification: "",
    lastDate: "",
    publishedDate: "",
  })

  const getJobData = async () => {
    try {
      let apiResponse = await getAllJobs();
      if (apiResponse.status == 200) {
        setJobData(apiResponse.data);
      } else {
        toast.error(apiResponse.responsee.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to Load Job Details");
    }
  };

  const addClick = async()=>{
    try {

      let token = localStorage.getItem('token')

      let header = {
        Authorization : `Bearer ${token}`,
      }
      let apiResponse = await addJob(addJobData,header)
      if(apiResponse.status == 201){
        toast.success(apiResponse.data.message)

      }else{
        toast.error(apiResponse.responsee.data.message)
      }
      
    } catch (error) {
      console.log(error)
      toast.error("Error Occured while Adding the job")
      
    }
  }

  return (
    <>
      <AdminHeader />

      <div>
        <div className="grid grid-cols-[2fr_5fr]">
          <AdminSideBar />

          <div>
            <Button
              className="bg-gray-900 m-6"
              onClick={() => setOpenModal(true)}
            >
              Add new Job
            </Button>

            <div className="border mt-10 bg-green-600 p-7 mx-10">
              <div className="flex">
                <div>
                  <h1 className="text-3xl ml-9 font bold">jobTitle</h1>
                  <div className="flex">
                    <h1 className="text-xl ">Salary</h1>
                    <h1 className="text-xl ml-9">Location</h1>
                  </div>
                  <div className="flex text-xl ">
                    <h1>Published date</h1>
                    <h1>Last Date</h1>
                  </div>

                  <p className="font-bold mt-7">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut
                    laudantium inventore voluptatem eveniet laborum amet aliquid
                    aut corrupti animi, consequatur, porro explicabo
                    necessitatibus atque temporibus assumenda odio. Officia,
                    perspiciatis mollitia.
                  </p>
                </div>

                <div>
                  <button className="bg-red-700">Delete</button>
                  <div className="flex">
                    <h1>Qaulification</h1>
                    <h1>Experience</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        className="mt-50  mx-60"
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader>Add Job</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <input
            onChange={(e)=>setAddJobData({...addJobData,jobTitle:e.target.value})}
            value={addJobData.jobTitle}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Job Title"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,salary:e.target.value})}
            value={addJobData.salary}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Salary"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,jobLocation:e.target.value})}
            value={addJobData.jobLocation}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Location"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,publishedDate:e.target.value})}
            value={addJobData.publishedDate}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Published Date"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,lastDate:e.target.value})}
            value={addJobData.lastDate}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Last Date"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,qualification:e.target.value})}
            value={addJobData.qualification}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Qualification"
            />
            <input
             onChange={(e)=>setAddJobData({...addJobData,experience:e.target.value})}
            value={addJobData.experience}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              type="text"
              placeholder="Experience"
            />
            <textarea
             onChange={(e)=>setAddJobData({...addJobData,jobDescription:e.target.value})}
            value={addJobData.jobDescription}
              cols={43}
              className="bg-white text-black p-2 mx-2 border rounded-2xl"
              placeholder="Description"
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="alternative" onClick={() => setOpenModal(false)}>Close</Button>
          <Button color="alternative" onClick={addClick}>
            Add Job
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default AdminCareer;
