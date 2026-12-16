import { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const Auth = () => {

  const [mode,setMode] = useState('signup');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { signUp,user,logout,login } = useContext(AuthContext);
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  function onSubmit(data) {
    let result;
    if (mode === "login") {
      result=login(data.email,data.password);
    }
    else {
      result=signUp(data.email,data.password);
    }
    if (result.success === true) {
      navigate("/");
    } else {
      setError(result.error);
    }
  }
  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          {user && <p className="success-message">User logged in as {user.email}</p>}
          <button onClick={()=>logout()}>logout</button>
          <h1 className="page-title">
            { mode==="signup" ? "Sign Up" : "Log In" }
          </h1>
          <form action="" className="auth-form" onSubmit={ handleSubmit(onSubmit)}>
            {error&&<div className="error-message">{error}</div>}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" id="email" name="email" className="form-input" {...register("email", { required: "Email is required" })} />
              { errors.email && <span className="form-error">{errors.email.message}</span> }
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" id="password" name="password" className="form-input" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters", maxLength: { value: 12, message: "Password must be at most 12 characters" } } })} />
              { errors.password && <span className="form-error">{errors.password.message}</span> }
            </div>
            <button type="submit" className="btn btn-primary">
              { mode==="signup" ? "Sign Up" : "Log In" }
            </button>
          </form>
          <div className="auth-switch">
            {mode === "signup" ? (
              <p>
                Already have an account? <span className="auth-link" onClick={()=>setMode("login")}>Log in</span>
              </p>
            ) : (
                <p>
                  Don't have an account? <span className="auth-link" onClick={()=>setMode("signup")}>Sign up</span>
                </p>
            )}
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth