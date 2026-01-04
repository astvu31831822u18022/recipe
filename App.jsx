import "./App.css"
import Imgcom from "./img"
import Simplecom from "./simple"
import Ingredientcom from "./ingredients"
import Instructioncom from "./instruction"
import Nutritioncom from "./nutrition"

export default function Appcomp(){
     return<div className="cont">
        <div>
            <Imgcom></Imgcom>
            <Simplecom></Simplecom>
            <Ingredientcom></Ingredientcom>
            <Instructioncom></Instructioncom>
            <Nutritioncom></Nutritioncom>
        </div>
     </div>
}
