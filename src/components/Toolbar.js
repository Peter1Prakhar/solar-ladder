import { Rect, Circle, IText, PencilBrush } from "fabric";
import { useState } from "react";

export default function Toolbar({ canvas }) {
  const [isDrawing, setIsDrawing] = useState(false);

  const addRect = () => {
    const rect = new Rect({ left: 100, top: 100, width: 120, height: 80, fill: "skyblue" });
    canvas.add(rect);
  };

  const addCircle = () => {
    const circle = new Circle({ left: 200, top: 200, radius: 50, fill: "lightgreen" });
    canvas.add(circle);
  };

  const addText = () => {
    const text = new IText("Edit me", { left: 150, top: 150, fontSize: 24, fill: "black" });
    canvas.add(text);
  };

  const togglePen = () => {
    if (!canvas) return;
    canvas.isDrawingMode = !isDrawing;
    if (!isDrawing) {
      canvas.freeDrawingBrush = new PencilBrush(canvas);
      canvas.freeDrawingBrush.width = 3;
      canvas.freeDrawingBrush.color = "black";
    }
    setIsDrawing(!isDrawing);
  };

  const deleteSelected = () => {
    const active = canvas.getActiveObject();
    if (active) canvas.remove(active);
  };

  const changeColor = (color) => {
    const active = canvas.getActiveObject();
    if (active && active.set) {
      active.set("fill", color);
      canvas.renderAll();
    }
  };

  return (
    <div style={{ marginBottom: "10px", display: "flex", gap: "10px", justifyContent: "center" }}>
      <button onClick={addRect}>▭ Rectangle</button>
      <button onClick={addCircle}>◯ Circle</button>
      <button onClick={addText}>T Text</button>
      <button onClick={togglePen}>{isDrawing ? "Stop Pen" : "✏️ Pen"}</button>
      <button onClick={deleteSelected}>🗑 Delete</button>
      <label>
        🎨 Color:
        <input type="color" onChange={(e) => changeColor(e.target.value)} style={{ marginLeft: "5px" }} />
      </label>
    </div>
  );
}
