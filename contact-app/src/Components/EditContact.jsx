



import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function EditContact(props) {
  const navigate = useNavigate();
  const location = useLocation();

  const contact = location.state?.contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ Pre-fill form
  useEffect(() => {
    if (contact) {
      setName(contact.name);
      setEmail(contact.email);
    }
  }, [contact]);

  const update = (e) => {
    e.preventDefault();

    if (name === "" || email === "") {
      alert("All fields are mandatory");
      return;
    }

    // ✅ Include ID
    props.updateContactHandler({
      id: contact.id,
      name,
      email,
    });

    navigate("/");
  };

  // ✅ Safety check
  if (!contact) {
    return <h2>No Contact Data Found</h2>;
  }

  return (
    <div className="ui main">
      <h2>Edit Contact</h2>

      <form className="ui form" onSubmit={update}>
        <div className="field">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="ui button blue">Update</button>
      </form>
    </div>
  );
}

export default EditContact;