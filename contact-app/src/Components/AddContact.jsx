
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddContact(props) {

  const [name, setName] = useState("");
  //State variable for name
  const [email, setEmail] = useState("");
  //State variable for email
  const navigate = useNavigate();

  const add = (e) => {
    e.preventDefault();
    // Prevents page refresh on form submit
    if (name === "" || email === "") {
      alert("All fields are mandatory");
       // Shows alert if any field is empty
      return;
      // Stops further execution
    }

    props.addContactHandler({ name, email });
    // Sends new contact data (name & email) to parent component

    setName("");
    setEmail("");
    // Clears input fields after adding contact


    navigate("/"); 
    // Redirects user to home page (contact list)
  };
   //creates a form to add a new contact (name + email).
  return (
    // Main container for the Add Contact page 
    <div className="ui main">
      <h2>Add Contact</h2>
      
      {/* onSubmit={add} → when user clicks Add, the add function runs */}
      <form className="ui form" onSubmit={add}>

        <div className="field">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {/* Controlled input: updates name state as user types */}
        </div>

        <div className="field">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
           {/* Controlled input: updates email state as user types */}
        </div>

        <button className="ui button blue">Add</button>
      </form>
    </div>
  );
}

export default AddContact;