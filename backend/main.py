from fastapi import FastAPI, WebSocket
import cv2, mediapipe as mp, numpy as np, base64, asyncio

app = FastAPI()
mp_face = mp.solutions.face_mesh.FaceMesh(max_num_faces=2)

teachers = set()
state = {
    "status": "Waiting",
    "color": "gray",
    "timeline": []
}

@app.websocket("/ws/teacher")
async def teacher(ws: WebSocket):
    await ws.accept()
    teachers.add(ws)
    try:
        while True:
            await asyncio.sleep(1)
            await ws.send_json(state)
    except:
        teachers.remove(ws)

@app.websocket("/ws/student")
async def student(ws: WebSocket):
    await ws.accept()
    while True:
        data = await ws.receive_text()
        img = base64.b64decode(data.split(",")[1])
        arr = np.frombuffer(img, np.uint8)
        frame = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        res = mp_face.process(rgb)

        status, color = "Focused", "green"

        if not res.multi_face_landmarks or len(res.multi_face_landmarks) > 1:
            status, color = "Proctor Alert", "red"
        else:
            lm = res.multi_face_landmarks[0].landmark
            brow = lm[65].y - lm[158].y
            smile = abs(lm[61].x - lm[291].x)
            tilt = abs(lm[1].x - lm[199].x)

            if brow < -0.005 and smile < 0.03:
                status, color = "Confused", "yellow"
            elif tilt > 0.03:
                status, color = "Confused", "yellow"


        state["status"] = status
        state["color"] = color
        state["timeline"].append(status)
        state["timeline"] = state["timeline"][-30:]
