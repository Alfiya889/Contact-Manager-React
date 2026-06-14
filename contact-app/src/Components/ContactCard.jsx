import React from "react";
import {Link} from 'react-router-dom';
import user from '../images/user.jpg'
const ContactCard=(props)=>{
    const{id,name,email}=props.contact;
    // Extracts id, name, and email from the contact object passed via props
    //ContactCard is a functional component
    return(
          <div className="item">
          <img className="ui avatar image" src={user} alt="" />
                <div className="content">
                  
                   <Link
                    to={`/contact/${id}`}
                   
                  state={{contact:props.contact}}
                  >
                   
                   <div className="header">{name}</div>
                   <div>{email}</div>
                   {/* //Displays the contact's name and email in the UI
                   //To make contacts detail clickable use link */}
                   </Link>
                   
                     
                </div>
                <div className="actions">
                <button
              className="edit-btn"
              onClick={() => props.editHandler(props.contact)}
              >
              ✏️
              </button>
              {/* // Calls editHandler with contact data when edit button is clicked */}
                

                <button
                 className="delete-btn"
                 onClick={() => props.clickHandler(id)}
                >
               🗑️
               </button>
               </div>

               

            </div>
    );

}
export default ContactCard;
//Single contact ui