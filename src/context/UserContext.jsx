
import {  createContext, useState } from 'react';


// ccreate the context object
export const UserContext = createContext();  

// 2.create the provider
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({ 
        name: 'Dineo',
         age: 30

        })
    // function to update context values
const updateAge=(newAge) =>{
    setUser({...user, age: newAge})}
   

return (
    <UserContext.Provider value={{user, updateAge}}>
        {children}
    </UserContext.Provider>
)    
}
