import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { toast } from 'react-toastify'

const AdminApplications = () => {

    const [applicationData, setApplicationData] = useState([])

    useEffect(() => {
        getAllApplicationData()
    }, [])

    const getAllApplicationData = async () => {
        try {
            let token = localStorage.getItem("token")
            let header = {
                Authorization: `Bearer ${token}`
            }

            let apiResponse = await getAllApplicationData(header)

            if (apiResponse.status == 200) {
                setApplicationData(apiResponse.data.allApplications)

            } else {
                // toast.error(apiResponse.response.data.message)
            }

        } catch (error) {

            // console.log(error)
            // toast.error("Something went wrong, can't get application data")

        }
    }


    return (
        <>

            <AdminHeader />
            <div className='grid grid-cols-[2fr_5fr]' >

                <AdminSideBar />

                <div>

                    <h1 className='text-center font-bold text-2xl ' > Job Applications</h1>

                    { 
                        applicationData?.length > 0 ? ( <div>

                            {
                                applicationData?.map((eachApp) => (
                                    <div>
                                        {eachApp.name}
                                    </div>
                                ))
                            }

                        </div> ) : <h1>No job applications Found..</h1>
                    }

                </div>


            </div>
        </>
    )
}

export default AdminApplications