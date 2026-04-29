import React, {useState, useEffect} from "react";
import Loader from "./components/loader";
import Navbar from "./components/navbar";
import Home from "./components/home"; 

function App() {
  const [loading, setloading]= useState(true);
    
  useEffect(()=> {
    const timer = setTimeout(()=>{
      setloading(false);
    },2000);
    return ()=> clearTimeout(timer);
  },[]);

  const recargar = ()=>{
    setloading(true);
    setTimeout(()=>{
      setloading(false);
    },2000);  
  };
    if (loading){
      return<Loader/>
    }
    return(
      <>
        <Navbar/>
        <Home onRecargar={recargar}/>
      </>
    );
}

export default App;
