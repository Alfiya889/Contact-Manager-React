import React,{useEffect, useState} from "react";
import { BrowserRouter as Router,UNSAFE_DataRouterStateContext,Route, Routes } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import api from "./api/contacts";
import Header from "./Components/Header";
 import AddContact from "./Components/AddContact";
import ContactList from "./Components/ContactList";
import ContactDetail from "./Components/ContactDetail";
import EditContact from "./Components/EditContact";

export default function App() {
  const LOCAL_STORAGE_KEY="contacts";
 
  // Creates a state variable `contacts` (initially an empty array)
  // and a function `setContacts` to update the contact list
  const [contacts, setContacts] = useState([]);
  const[searchTerm,setSearchTerm]=useState("");
  const[searchResults,setSearchResults]=useState([]);

//Retreive Contacts
const retrieveContacts= async()=>{
  const response= await api.get("/contacts");
  return response.data;

}
  // Function to handle adding a new contact
  //get contact from AddContact page
  const addContactHandler=async(contact)=>{
    //contact → object received (e.g., { name, email })
    console.log(contact);
    // Logs the received contact data (for debugging)
    const request={
      id:uuidv4(),
      // Generates a unique ID for each contact
      ...contact
      // Spreads contact properties (name, email) into this object.previous contacts

    }
    const response= await api.post("/contacts",request);
    //Old datas are preserved and displayed,giving id to each contacts using uuid
     //setContacts([...contacts, response.data]);
     setContacts((prev) => [...prev, response.data]);
  };
const removeContactHandler = async (id) => {
  await api.delete(`/contacts/${id}`);

  // Filter out the deleted contact
  const newContactList = contacts.filter((contact) => {
    return contact.id !== id;
  });

  // Update state
  setContacts(newContactList);
};

  // //Deleting the contact based on the id
  // const removeContactHandler=async (id)=>{
  //   await api.delete(`/contacts/${id}`);
  //    // Sends DELETE request to backend to remove contact
  //   const newContactList=contacts.filter((contact)=>{
  //     return contact.id!==id;
  //     // Keeps all contacts except the one with the given id
  // });
  //   });

  //   setContacts(newContactList);
  //    // Updates state → UI refreshes without deleted contact
  // }
  const updateContactHandler = async (contact) => {
  const response = await api.put(`/contacts/${contact.id}`, contact);

  setContacts((prev) =>
    prev.map((c) => (c.id === contact.id ? response.data : c))
  );
};
const searchHandler=(searchTerm)=>{
  setSearchTerm(searchTerm);
  if(searchTerm.trim()!==""){
   const newContactList=contacts.filter((contact)=>{
    return (Object.values(contact).join("").toLowerCase().includes(searchTerm.toLowerCase()));
   });
   setSearchResults(newContactList);
  }
  else{
    setSearchResults(contacts);
  }

};
  //Retrieving data back from local storage
   useEffect(()=>{
    // const retrieveContacts=JSON.parse(localStorage.getItem( LOCAL_STORAGE_KEY));
    // if(retrieveContacts)  setContacts(retrieveContacts);       
      const getAllContacts=async()=>{
        const allContacts=await retrieveContacts();
        if(allContacts) setContacts(allContacts);
      }    
      getAllContacts();               


  },[]);
  
  useEffect(()=>{
   // localStorage.setItem( LOCAL_STORAGE_KEY,JSON.stringify(contacts));
    //Storing entered data into local storage                        
  },[contacts]);
   // Saves contacts to localStorage whenever contacts state changes
    return (
      <div className="ui container">
        <Router>
           {/* Enables routing in the app */}
        <Header/>
        <Routes>
           {/* Defines all routes */}
           {/* Home route - displays contact list */}
          <Route
          
           path="/" 
           element={
           <ContactList
             // Show all contacts if no search, else show filtered results
           contacts={searchTerm.length<1? contacts:searchResults}
           // Function to delete a contact
            getContactId={removeContactHandler}
            // Current search term
            term={searchTerm}
            // Function to handle search input
            searchKeyWord={searchHandler}
            />
            }
            />
             {/* Route to add a new contact */}
          <Route 
          path="/add"
          element={
           <AddContact addContactHandler={addContactHandler}
           />
           }
           /> 
           {/* Route to view contact details (dynamic ID) */}
           <Route
            path="/contact/:id"
            element={<ContactDetail />}
           />
            {/* Route to edit a contact (dynamic ID) */}
           <Route
           path="/edit/:id"
           element={
           <EditContact updateContactHandler={updateContactHandler} />
  }
/>
           
         </Routes>
        
        
        </Router>
        
        
      </div>
    )
}

 
