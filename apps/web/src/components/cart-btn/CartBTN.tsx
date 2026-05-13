import React from "react";
import { useNavigate } from "react-router-dom";

const CartBTN : React.FC =()=>{
    const navigate = useNavigate();
    function handleCartClick(){
        navigate("/cart");
    }

    return(
        <div className="card-btn-box">
            <button className="cart-btn" onClick={handleCartClick}>
                Cart
            </button>
        </div>
    )
}

export default CartBTN;