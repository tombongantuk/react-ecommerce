/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';
export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem('currentUserEmail') ? { email: localStorage.getItem('currentUserEmail') } : null);

  function signUp(email, password) {
    // alert(`Signed up with email: ${email} and password: ${password}`);
    const users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
    if (users.find(user => user.email === email)) {
      return{succcess:false,error:"Email already exists"};
     }
    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUserEmail', email);
    setUser({email});
    return {success:true,error:null};
  }
  function login(email, password) {
    const users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
    const user = users.find(user => user.email === email && user.password === password);
    if (user) {
      localStorage.setItem('currentUserEmail', email);
      setUser({email});
      return {success:true,error:null};
    } else {
      return {success:false,error:"Invalid email or password"};
    }
  }
  function logout() {
    localStorage.removeItem('currentUserEmail');
    setUser(null);
  }
  return <AuthContext value={{signUp,user,logout,login} }>{children}</AuthContext>
};