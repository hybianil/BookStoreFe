import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { getAllJobs } from '../services/AllApi'

  const Careers = ()=>{

 const [jobData, setJobData] = useState([])

       useEffect(()=>{
        loadJobs()
       },[])

  const loadJobs = async () => {
    let apiResponse = await getAllJobs()

    if (apiResponse.status == 200) {
      setJobData(apiResponse.data)
    }
  }

  return (

    <>
      <Header />

      <div>
        {
          jobData?.length>0 ? <div>

          {
            jobData.map((eachJob)=>(
           <div className="border mt-10 bg-green-600 p-7 mx-10">
              <div className="flex">
                <div>
                  <h1 className="text-3xl ml-9 font bold">{eachJob.jobTitle}</h1>
                  <div className="flex">
                    <h1 className="text-xl ">{eachJob.salary}</h1>
                    <h1 className="text-xl ml-9">{eachJob.jobLocation}</h1>
                  </div>
                  <div className="flex text-xl ">
                    <h1>{eachJob.publishedDate}</h1>
                    <h1>{eachJob.lastDate}</h1>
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
               
                  <div className="flex">
                    <h1>{eachJob.qualification}</h1>
                    <h1>{eachJob.experience}</h1>
                  </div>
                </div>
              </div>
            </div>
            ))
          }

          </div> : <h1>No Jobs Added</h1>
        }
      </div>
    </>
  )
}

export default Careers