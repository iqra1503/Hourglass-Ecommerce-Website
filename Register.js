import React,{useState} from 'react';
import Layout from '../../components/layout/layout';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';



const Register = () => {

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [phone,setPhone] = useState("");
    const [address,setAddress] = useState("");
    const [answer,setAnswer] = useState("");
    const navigate = useNavigate();

    //form function
    const handleSubmit = async  (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/v1/auth/register",{name,email,password,phone,address,answer});
            if(res && res.data.success){
                toast.success(res.data.message);
                navigate("/login");
            } else{
                toast.error(res.data.message);
            }

        } catch(error) {
            console.log(error);
            toast.error('Something went wrong');
        }
    };



  return (
    <Layout title={"Register Now!"}> {/* Still capitalize in JSX */}
       <div className="auth-container">
        <h1 className="auth-title">Register Page</h1>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control" placeholder="Enter Name" required />
            
          </div>


          <div className="form-group">
            
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" placeholder="Enter Email" required />
            
          </div>
          
          <div className="form-group">
         
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" placeholder="Enter Password" required />
          </div>

          <div className="form-group">
           
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-control" placeholder="Enter contact" required />
            
          </div>

          <div className="form-group">
            
            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control" placeholder="Enter Address" required />
            
          </div>

          <div className="form-group">
            
            <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} className="form-control" placeholder="What is your favourite sports?" required />
            
          </div>
          
          
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default Register;