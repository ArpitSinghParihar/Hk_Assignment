import React, { useContext, useEffect, useState } from "react";
import Card from "../../Components/Card/Card";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext";

const Home = () => {
  const { query, setQuery, filterData, value, setValue } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="relative w-full p-2 flex flex-col gap-3 h-screen">
      <input
        className="w-full border rounded mt-2 p-1"
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        placeholder="Search your recipe here..."
      />
      <select
        className="w-full border rounded p-1 cursor-pointer"
        onChange={(e) => setValue(e.target.value)}
        value={value}
      >
        <option value="">All Categories</option>
        <option value="veg">Veg</option>
        <option value="nonveg">Non-Veg</option>
        <option value="dessert">Dessert</option>
        <option value="snacks">Snacks</option>
        <option value="drinks">Drinks</option>
        <option value="breakfast">Breakfast</option>
        <option value="salad">Salad</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mt-4">
        {filterData &&
          filterData.map((r) => (
            <Link key={r.id} to={`/create/${r.id}`}>
              <Card r={r} />
            </Link>
          ))}
      </div>
      <button
        onClick={() => navigate("/create")}
        className="absolute bottom-6 w-full bg-blue-700 p-2 text-white border rounded cursor-pointer"
      >
        Add recipe
      </button>
    </div>
  );
};

export default Home;
