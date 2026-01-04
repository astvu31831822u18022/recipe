import react from "react"
import { createRoot } from "react-dom/client";
import "./index.css"
import Appcomp from "./App"

createRoot(document.getElementById("root")).render(
    <div>
        <Appcomp></Appcomp>
    </div>
)