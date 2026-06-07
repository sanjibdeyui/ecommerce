import React, { useContext } from 'react'

import { UserDataContext } from '../../context/UserDataProvider/UserDataContext';
import Buttons from '../../Component/buttons/Buttons';


const HomePage = () => {
  const { userData, setUserData } = useContext(UserDataContext);

  return (
    <div>
      <h1>Welcome, {userData.firstName ? userData.firstName : "Guest" }!</h1>
      <Buttons 
        btnText = "Log in"
        linkPath = "/login"
        btnStyle = "primary"
      />
      <Buttons 
        btnText = "Sign up"
        linkPath = "/signup"
        btnStyle = "secondery"
      />
    </div>
  )
}

export default HomePage