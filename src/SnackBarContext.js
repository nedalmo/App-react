import {createContext} from "react";
import { useState,useContext} from "react";
 import Snackbarf from "./snackBar"

 
     let SnackBarContext = createContext({});

   export default  function SnackProvider({children}){
        let [openSnack , setOpenSnack] = useState(false);
        let [messageSnack , setMessageSnack] = useState("");

       function handleOpenSnack(message){
      setOpenSnack(true)
      setMessageSnack(message)
      setTimeout(()=>{
        setOpenSnack(false)
      },2000)
    }

        return(
            <SnackBarContext.Provider value={{handleOpenSnack}}>
                      <Snackbarf openSnack = {openSnack} Message = {messageSnack}/>
                
                {children}
            </SnackBarContext.Provider>
        )
    }

  export   function useSnackBar(){
   return   useContext(SnackBarContext);
   
}

