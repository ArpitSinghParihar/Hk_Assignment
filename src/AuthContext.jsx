import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
      const [query, setQuery] = useState("");
        const[value,setValue] = useState('')
      const[filterData, setFilterData] = useState([]);
  const [allRecipe, setAllRecipe] = useState(() => {
    return JSON.parse(localStorage.getItem("recipe")) || [];
  });

  useEffect(() => {
    return localStorage.setItem("recipe", JSON.stringify(allRecipe));
  }, [allRecipe]);

    useEffect(()=>{
    applyFilter();
  },[query,value,allRecipe])

  const applyFilter = () => {
    let cr=[...allRecipe];
    if(query){
      cr=cr.filter((f)=>f.name.toLowerCase().startsWith(query.toLowerCase()))
    }
    if(value){
      cr=cr.filter((f)=>f.value.toLowerCase().startsWith(value.toLowerCase()))
    }
    setFilterData(cr);
  }

  return (
    <AuthContext.Provider value={{ allRecipe, setAllRecipe, query,setQuery, filterData,setValue, value }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
