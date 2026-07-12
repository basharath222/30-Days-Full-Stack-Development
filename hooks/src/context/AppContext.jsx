import { createContext } from "react";

export const AppContext = createContext();

const ContextProvider = (props) =>{
    const phone = "9876543218";
    const name = "Basharath";
    const details = {age: 20, clg: "SIT"}
    return(
        <AppContext.Provider value={{phone,name,details}}>
            {props.children}
        </AppContext.Provider>
    )
}

export default ContextProvider