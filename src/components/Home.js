import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Home() {
  const navigate = useNavigate();

  const createNewCanvas = async () => {
    try {
      const docRef = await addDoc(collection(db, "canvases"), { data: {} });
      navigate(`/canvas/${docRef.id}`);
    } catch (e) {
      console.error("Error creating canvas: ", e);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🖌 Canvas Editor</h1>
      <button onClick={createNewCanvas} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Create New Canvas
      </button>
    </div>
  );
}
