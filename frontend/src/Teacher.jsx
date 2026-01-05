
import { useEffect, useState } from "react"

export default function Teacher() {
  const [data,setData] = useState({status:"Waiting",timeline:[]})

  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8000/ws/teacher")
    ws.onmessage = e=>setData(JSON.parse(e.data))
  },[])

  return (
    <div style={{textAlign:"center"}}>
      <h2 style={{color:data.color}}>{data.status}</h2>
      <div>
        {data.timeline.map((_,i)=>(
          <span key={i}>|</span>
        ))}
      </div>
    </div>
  )
}
