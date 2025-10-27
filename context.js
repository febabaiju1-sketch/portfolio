import React, { useContext, useEffect, useState } from "react";
import App from "./App";

const API_URL=`http://www.omdbapi.com/?apikey=30b1e512&s=titanic`;
const AppContext =React.createContext();

const AppProvider=({children})=>{
    const [isLoading, setIsLoading]=useState(true);
    const [movie, setMovie]=useState([])

    const getMovies=async(url)=>{
        try{
            const res = await fetch(url);
            const data= await res.json();
            console.log(data)
            if(data.Response==="True"){
                setIsLoading(false);
                setMovie(data.Search)
            }
        }catch(error){
            console.log(error);
        };
    }

    useEffect(()=>{
        getMovies(API_URL);
    },[])
    
    return(
        <AppContext.Provider value={{isLoading,movie}}>{children}</AppContext.Provider>
    )
};

const useGlobalContext=() =>{
    return useContext(AppContext)
}

export {AppContext,AppProvider,useGlobalContext};