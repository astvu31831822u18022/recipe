import "./nutrition.css"
export default function Nutritioncom(){
    return<div>
        <h4>Nutrition</h4>
        <p>The table below shows nutritional values per serving without the additional fillings.</p>
        <div className="first">
            <p>Calories</p><p id="one">277kcal</p>
        </div><hr/>
        <div className="first">
            <p>Carbs</p><p id="two">0g</p>
        </div><hr/>
        <div className="first">
            <p>Protein</p><p id="three">20g</p>
        </div><hr/>
        <div className="first">
            <p>Fat</p><p id="four">22g</p>
        </div>
    </div>
}