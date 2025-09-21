
import Layout from '../../components/layout/layout';
import React,{useState} from 'react';
import "../../styles/AuthStyles.css";

import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';


const ForgotPassword = () => {

    const [email,setEmail] = useState("");
    const [newPassword,setNewPassword] = useState("");
    const [answer,setAnswer] = useState("");
    
    
    const navigate = useNavigate();
   

    //form function
    const handleSubmit = async  (e) => {
        e.preventDefault();
        try {
          console.log("Sending:", { email, answer, newPassword });
            const res = await axios.post(
                "api/v1/auth/forgot-password",
                { email, newPassword, answer },
                { headers: { 'Content-Type': 'application/json' } }
              );

              console.log("Response:", res.data);

            if(res.data.success){
                toast.success(res.data.message);
                
                
                navigate("/login");
            } else{
                toast.error(res.data.message);
            }

        } catch(error) {
          console.error("Full error:", error);
    console.error("Error response:", error.response?.data);
           // console.log(error);
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    };


  return (
    <Layout title={'Forgot Password - Coffee Cup'}>
         <div className="register-container">
        <h1 className="register-title">RESET PASSWORD</h1>
        
        <form onSubmit={handleSubmit} className="register-form">
          


          <div className="form-group">
            
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" placeholder="Enter Email" required />
            
          </div>
          
        
          <div className="form-group">
            
            <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} className="form-control" placeholder="Enter Your Favourite Sports Name" required />
            
          </div>
          

          <div className="form-group">
         
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="form-control" placeholder="Enter Password" required />
          </div>

          
          
          
          


          <button type="submit" className="btn btn-primary">
            RESET
          </button>

        </form>
      </div>
      
    </Layout>
  )
}

export default ForgotPassword;
