import React, { useEffect, useState } from 'react';
import { UserDataContext } from './UserDataContext';

const UserDataProvider = ({ children }) => {
    const [userData, setUserData] = useState({});

    useEffect(() => {
      console.log("UserDataContext Updated:", userData);
    }, [userData]);

  return (
    <UserDataContext.Provider value={{ userData, setUserData }}>
      {children}
    </UserDataContext.Provider>
  )
}

export default UserDataProvider;