import React, { useState } from "react";

const Form = ({data}) => {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [time, setTime] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [step, setStep] = useState("");
  return(
    <div>
        <form
          className="  p-4 flex flex-col justify-center items-center gap-2 border rounded-2xl"
          onSubmit={handleSubmit}
        >
          <h2 className="font-bold underline">ADD RECIPE</h2>
          <label className="w-full p-2">
            Recipe Name:
            <input
              className="w-full border rounded p-1"
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter the recipe name.."
            />
          </label>
          <label className="w-full p-2">
            Category
            <select
              className="w-full border rounded p-1"
              onChange={(e) => setValue(e.target.value)}
              value={value}
            >
              <option value="">Select</option>
              <option value="veg">Veg</option>
              <option value="nonveg">Non-Veg</option>
              <option value="dessert">Dessert</option>
              <option value="snacks">Snacks</option>
              <option value="drinks">Drinks</option>
              <option value="breakfast">Breakfast</option>
              <option value="salad">Salad</option>
            </select>
          </label>
          <label className="w-full p-2">
            Cooking Time(mins)
            <input
              className="w-full border rounded p-1"
              onChange={(e) => setTime(e.target.value)}
              value={time}
              placeholder="Enter cooking time.."
            />
          </label>
          <label className="w-full p-2">
            Ingredients
            <textarea
              className="w-full border rounded resize-none p-1"
              onChange={(e) => setIngredient(e.target.value)}
              value={ingredient}
              cols={1}
              placeholder="Enter ingredients seperated by commas.."
            />
          </label>
          <label className="w-full p-2">
            Steps
            <textarea
              className="w-full border rounded resize-none p-1"
              onChange={(e) => setStep(e.target.value)}
              value={step}
              cols={2}
              placeholder="Enter steps to cook..."
            />
          </label>
          <button className="w-full bg-blue-600 p-1 border rounded cursor-pointer">
            Add
          </button>
        </form>
    </div>
  );
};

export default Form;
