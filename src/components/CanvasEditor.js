import { Canvas } from "fabric";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import Toolbar from "./Toolbar";

export default function CanvasEditor() {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const { canvasId } = useParams();

  useEffect(() => {
    const c = new Canvas(canvasRef.current, {
      height: 600,
      width: 900,
      backgroundColor: "#fff",
    });
    setCanvas(c);
    return () => c.dispose();
  }, []);

  useEffect(() => {
    if (!canvas) return;

    const loadCanvas = async () => {
      const docRef = doc(db, "canvases", canvasId);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists() && snapshot.data().data) {
        canvas.loadFromJSON(snapshot.data().data, () => canvas.renderAll());
      }
    };

    loadCanvas();
  }, [canvas, canvasId]);

  const handleSave = async () => {
    if (!canvas) return;
    await setDoc(doc(db, "canvases", canvasId), { data: canvas.toJSON() });
    alert("Canvas saved successfully!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <Toolbar canvas={canvas} />
      <canvas ref={canvasRef} style={{ border: "1px solid black", marginTop: "10px" }} />
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleSave}>💾 Save</button>
      </div>
    </div>
  );
}
