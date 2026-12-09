import React from 'react'
// import {Button} from "@/components/ui/button"
// import StudentCard from "../components/StudentCard"
// import StudentDetails from "../components/StudentDetails"
// import StudentForm from "../components/StudentForm"
import {useEffect,useState} from "react"
import socket from "../services/socket"

function DashBoard () {
  // const[students,setStudents] = useState([])

  // useEffect(()=>{
  //   document.title="Student count"+students.length
  // },[students])
  // const addStudent = (student) => {
  //   setStudents([...students,student])
  // }

  useEffect(()=>{
    const handleConnect = () => {
      console.log("Connected to server", socket.id)
    }

    const handleConnectError = (error) => {
      console.log("Connection error: ", error.message)
    }

    socket.on("connect", handleConnect)
    socket.on("connect_error", handleConnectError)

    if (socket.connected) {
      handleConnect()
    } else {
      socket.connect()
    }

    //Cleanup when component closes
    return () => {
      socket.off("connect", handleConnect)
      socket.off("connect_error", handleConnectError)
    }
  }, [])
    

  return (
    <div>
      <h1>Student Dashboard</h1>
    </div>
    // <div className = "flex-1 bg-gray-100 p-6">
    //     <h2 className="mb-5 text-2xl font-bold">Dashboard</h2>
    //     <div className="grid grid-cols-3 shadow">
    //     <StudentCard
    //     Name="Christina"
    //     RollNo="06"
    //     />
    //     <StudentCard
    //     Name="Yashaswini"
    //     RollNo="53"
    //     />
    //     <StudentCard
    //     Name="Rene Jaslyn"
    //     RollNo="22"
    //     />
    //     </div>
    //     <button className="m-4 rounded bg-blue-800 p-4 text-white">
    //       Add Student
    //     </button>
    // </div>
//     <div className="flex flex-col items-start gap-3 mb-8">
//   <h1 className="text-3xl font-bold text-blue-900">
//     Dashboard
//   </h1>

//   <p className="text-lg text-gray-600">
//     Students count: {students.length}
//   </p>
// </div>
  //   <div className="text-blue-900">
  //   <h1 className="underline font-bold">Dashboard</h1>
  //   <p>Students count:{students.length}</p>
  //   <StudentForm addOn={addStudent}/>
  //   <>
  //   {students.map((s,index)=>(
  //   <StudentDetails key={index} {...s}/>
  //   )
  
  // )}
  //   </>
  //   </div>
  )
}

export default DashBoard