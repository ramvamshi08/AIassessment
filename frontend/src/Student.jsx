
import { useEffect, useRef } from "react"

export default function Student() {
  const video = useRef()
  const ws = useRef()

  useEffect(()=>{
    navigator.mediaDevices.getUserMedia({video:true}).then(s=>{
      video.current.srcObject = s
      ws.current = new WebSocket("ws://localhost:8000/ws/student")
    })
  },[])

  useEffect(()=>{
    const c = document.createElement("canvas")
    const ctx = c.getContext("2d")
    const i = setInterval(()=>{
      if(video.current && ws.current?.readyState===1){
        c.width = video.current.videoWidth
        c.height = video.current.videoHeight
        ctx.drawImage(video.current,0,0)
        ws.current.send(c.toDataURL("image/jpeg"))
      }
    },1000)
    return ()=>clearInterval(i)
  },[])

  return (
    <div style={{textAlign:"center"}}>
      <h2>Session Running</h2>
      <video ref={video} autoPlay />
    </div>
  )
}
