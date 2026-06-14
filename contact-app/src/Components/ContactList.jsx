import React,{useRef} from "react";
import {Link} from 'react-router-dom';
import ContactCard from "./ContactCard";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";


const ContactList=(props)=>{
    console.log(props);
    // Logs the props object to check data received from the parent component
    const inputEl=useRef("");

    const deleteContactHandler=(id)=>{
        props.getContactId(id);
    };
//     const contacts=[{
//         id:"1",
//         "name":"jubi",
//         email:"jubi@gmail.com"
//     },
const navigate = useNavigate();
//   ];

     const editContactHandler = (contact) => {
     //selected contact object (id, name, email)
     navigate(`/edit/${contact.id}`, {
     state: { contact },
     //Sends full contact data to the next page (EditContact)
  });
};

    const renderContactList=props.contacts.map((contact)=>{

        return(
           <ContactCard contact={contact} clickHandler={deleteContactHandler} key={contact.id}
           editHandler={editContactHandler}
           />
        );
    })
    // Maps over contacts array and renders a ContactCard component for each contact
    // const getSearchTerm = (e) => {
    // props.searchKeyWord(e.target.value);
    // };
    const getSearchTerm=()=>{
      props.searchKeyWord(inputEl.current.value);
    };
    return(
        <div className="main">
        <h2>Contact List
            {/* Adding link component for button */}
            <Link to='/add'>
             <button className="ui button blue right">Add Contact</button>
            </Link>
        
        </h2>
        <div className="ui search">
            <div className="ui icon input">
                <input ref={inputEl} type="text" placeholder="search contacts" className="prompt" value={props.term} onChange={getSearchTerm} />
               <FaSearch />
            </div>

        </div>
        <div className="ui celled list">
           {renderContactList.length>0?renderContactList:"No Contacts available"}
        </div>
        </div>
      
    );

};
export default ContactList;