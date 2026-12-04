

// THIS FILE OR CODE IN RUN IN ANY FOLDER UNDER 

import { createContext } from "react";
import { doctors } from "../assets/assets";


export const AppContext=createContext()
const AppContextProvider=( props)=>{


    // create the currency symbol 
    const currencySymbol='$'

    const value={
        doctors,
        currencySymbol

    }
    return(
        <AppContext.Provider value={value}>
        {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider;