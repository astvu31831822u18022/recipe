import "./ingredients.css"
export default function Ingredientcom(){
    let arr=["2-3 large eggs",
        "Salt, to taste","Pepper, to taste",
        "1 tablespoon of butter or oil",
        "Optional fillings: cheese, diced vegetables, cooked meats, herbs"]
    return<div>
        <h4>Ingredients</h4>
        <ul>
          {arr.map((e,i,a)=>{
           return <li key={i}>{e}</li>
          })}
        </ul><hr/>
    </div>
}