import React from "react";
import { useNavigate } from "react-router-dom";

interface UserBTNProps{
    isLoggedIn: boolean;
}


const UserBTN : React.FC<UserBTNProps> =(props)=>{
    const navigate = useNavigate();
    function handleUserClick(){
        // Navigate to user profile or login page
        if(props.isLoggedIn){
            navigate("/user");
        } else {
            navigate("/login");
        }
    }
    return(
        <div className="user-btn-box">
            <button className="user-btn" onClick={handleUserClick}>
                User
            </button>
        </div>
    )
}

export default UserBTN;