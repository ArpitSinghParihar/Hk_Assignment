import React, { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import { handleSuccess } from "../../utils";
import { ToastContainer } from "react-toastify";

const Details = () => {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [time, setTime] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [step, setStep] = useState("");
  const [editId, setEditId] = useState(null);

  const { id } = useParams();
  const { allRecipe, setAllRecipe } = useContext(AuthContext);
  const navigate = useNavigate();
  const realData = allRecipe.find((f) => f.id == id);

  const handleEdit = () => {
    setEditId(realData.id);
    setName(realData.name);
    setValue(realData.value);
    setStep(realData.step);
    setIngredient(realData.ingredient);
    setTime(realData.time);
  };
  
  const handleDelete = () => {
    const updated = allRecipe.filter((f) => f.id !== realData.id);
    setAllRecipe(updated);
    localStorage.setItem("recipe", JSON.stringify(updated));
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newData = {
      id: realData.id,
      name: name,
      value: value,
      time: time,
      ingredient: ingredient,
      step: step,
    };
    const index = allRecipe.findIndex((f) => f.id === realData.id);
    console.log("sdfsfs",index)
    if (index !== -1) {
      const updatedRecipe = [...allRecipe]
      updatedRecipe[index] = newData;
      setAllRecipe(updatedRecipe);
    }
    handleSuccess("Recipe Updated SuccessFully");
    setTimeout(() => {
      navigate("/");
      setEditId(null);
    }, 1000);
  };

  return (
    <div className="w-full h-screen  ">
      {!editId && (
        <div className="w-full flex gap-2 p-1 mt-2">
          <div className="w-[50%] "></div>
          <div className="w-[40%] p-1 flex flex-col gap-4">
            <h1 className="font-bold text-center">{realData?.name}</h1>
            <div className="flex justify-between">
              <span className="bg-gray-200 px-1 rounded">
                {realData?.value}
              </span>
              <p className="text-gray-400">{realData?.time} mins</p>
            </div>
            <p>
              Ingredients: <br />
              {realData?.ingredient}
            </p>
            <p>
              Steps: <br />
              {realData?.step}
            </p>
            <div className="flex gap-2 ">
              <button
                className="bg-blue-600 text-white px-4 rounded cursor-pointer"
                onClick={handleEdit}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-1 rounded cursor-pointer"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {editId && (
        <div className="flex flex-col justify-center items-center">
          <form
            className="  p-4 flex flex-col justify-center items-center gap-2 border rounded-2xl mt-4"
            onSubmit={handleSubmit}
          >
            <h2 className="font-bold underline">EDIT RECIPE</h2>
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
              Update
            </button>
          </form>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default Details;
