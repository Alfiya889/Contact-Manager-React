
import React from "react";
import { useLocation, Link } from "react-router-dom";
import user from "../images/user.jpg";

const ContactDetail = () => {
  const location = useLocation();

  // ✅ Safety check (VERY IMPORTANT)
  if (!location.state) {
    return <h2>No Contact Data Found</h2>;
  }

  const { name, email } = location.state.contact;

  return (
    <div className="main contact-detail">
      <div className="ui card centered">
        
        <div className="image">
          <img src={user} alt="user" />
        </div>

        <div className="content">
          <div className="header">{name}</div>
          <div className="description">{email}</div>
        </div>

      </div>

      <div className="center-div">
        {/* ✅ Better UX */}
        <Link to="/">
          <button className="ui button blue center">
            Back to Contact List
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ContactDetail;
//View the contact