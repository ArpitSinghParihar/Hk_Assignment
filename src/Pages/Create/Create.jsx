import React, { useContext, useState } from "react";
import { handleError, handleSuccess } from "../../utils";
import { ToastContainer } from "react-toastify";
import { AuthContext } from "../../AuthContext";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [time, setTime] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [step, setStep] = useState("");
  const { allRecipe, setAllRecipe } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const exist = allRecipe.some(
      (r) => r.name.toLowerCase() == name.toLowerCase()
    );
    if (exist) {
      handleError("Recipe already exist, try different..!");
      return;
    }
    const newRecipe = {
      id: Date.now(),
      name: name,
      value: value,
      time: time,
      ingredient: ingredient,
      step: step,
    };
    const updatedRecipe = [...allRecipe, newRecipe];
    setAllRecipe(updatedRecipe);
    handleSuccess("Recipe added successfully.");
    setTimeout(() => {
      navigate("/");
    }, 1000);
    setName("");
    setIngredient("");
    setStep("");
    setTime("");
    setValue("");
  };
  return (
    <div className="w-full flex flex-col justify-center items-center h-screen">
      <form
        className=" p-4 flex flex-col justify-center items-center gap-1 border rounded-2xl"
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
            type="number"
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
      <ToastContainer />
    </div>
  );
};

export default Create;
