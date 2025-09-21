import React,{useState} from 'react';
import "../../styles/AuthStyles.css";
import Layout from '../../components/layout/layout';
import axios from 'axios';
import { useNavigate,useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import {useAuth} from "../../context/auth";


const Login = () => {
   const url="http://localhost:8080"
    
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [auth,setAuth] = useAuth();
    
    const navigate = useNavigate();
    const location = useLocation();

    //form function
    const handleSubmit = async  (e) => {
        e.preventDefault();
      
        try {
            const res = await axios.post(`/api/v1/auth/login`,{email,password});
            console.log("hello")
            if(res && res.data.success){
                toast.success(res.data.message);
                setAuth({
                    ...auth,
                    user:res.data.user,
                    token:res.data.token,
                });
                localStorage.setItem('auth',JSON.stringify(res.data));
                navigate(location.state ||"/");
            } else{
                toast.error(res.data.message);
            }

        } catch(error) {
            console.log(error);
            toast.error('Something went wrong');
        }
    };

    return (
    <Layout title={"Login!"}> {/* Still capitalize in JSX */}
       <div className="auth-container">
        <h1 className="auth-title">Login Page</h1>
        
        <form onSubmit={handleSubmit} className="auth-form">
          


          <div className="form-group">
            
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" placeholder="Enter Email" required />
            
          </div>
          
          <div className="form-group">
         
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" placeholder="Enter Password" required />
          </div>

          
          
          
          <div className = "form-group">
          <button type="button" className="auth-extra-btn" onClick={() => {navigate('/forgot-password')}}>
            Forgot Password
          </button>
          </div>


          <button type="submit" className="btn btn-primary">
            LOGIN
          </button>

        </form>
      </div>
    </Layout>
  )
}

export default Login