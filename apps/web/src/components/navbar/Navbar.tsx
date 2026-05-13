import React from "react";
import Locations from "../location/Locations";
import SearchBar from "../searchbar/SearchBar";
import CartBTN from "../cart-btn/CartBTN";
import UserBTN from "../user-btn/UserBTN";
import "./navbar.css"

const Navbar: React.FC = () => {
  return (
    <div className="navbar navbar-expand-lg container">
      <div className="row gx-3">
        <div className="logo-field col-2">
          {/* add logo here */}
          <h3>Ecom</h3>
        </div>
        <div className="user-location col-2">
          {/* add user location here */}
          <Locations />
        </div>
        <div className="search-bar col-4">
          {/* add search bar here */}
          <SearchBar />
        </div>
        <div className="cart-section col-2">
          {/* add cart section here */}
          <CartBTN />
        </div>
        <div className="user-profile col-2">
          {/* add user profile here */}
          <UserBTN isLoggedIn={false} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
