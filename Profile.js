import React,{useEffect,useState} from 'react';
import Layout from '../../components/layout/layout';
import UserMenu from '../../components/layout/UserMenu';
import { useAuth } from '../../context/auth';
import axios from 'axios';
import toast from 'react-hot-toast';

const Profile = () => {

    //context
const [auth,setAuth] = useAuth();

   //state
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [phone,setPhone] = useState("");
    const [address,setAddress] = useState("");


    //get user data
    useEffect(() => {
      if(auth?.user) {
const {email,name,phone,address} =auth?.user;

setName(name || "");
setPhone(phone || "");
setEmail(email || "");
setAddress(address || "");

      }

},[auth?.user]);

 //form function
 const handleSubmit = async  (e) => {
    e.preventDefault();
    try {
        const {data} = await axios.put("/api/v1/auth/profile",{name,email,password,phone,address});

        if(data?.error){
          toast.error(data?.error)

        }else{
          setAuth({...auth,user: data?.updatedUser});
          let ls = localStorage.getItem("auth");
          ls = JSON.parse(ls);
          ls.user = data.updatedUser;
          localStorage.setItem('auth',JSON.stringify(ls));
          toast.success('Profile updated successfully');
        }
      

    } catch(error) {
        console.log(error);
        toast.error('Something went wrong');
    }
};

  return (
    <Layout title={'Your Profile'}>
        <div className = "container-flui p-3 m-3">
            <div className = "row">
                <div className = "col-md-3">
                    <UserMenu />
                </div>
                <div className = "col-md-9">

                <div className="register-container">
        <h1 className="register-title">USER PROFILE</h1>

                <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control" placeholder="Enter Name"  />
            
          </div>


          <div className="form-group">
            
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" placeholder="Enter Email" disabled />
            
          </div>
          
          <div className="form-group">
         
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" placeholder="Enter Password"  />
          </div>

          <div className="form-group">
           
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-control" placeholder="Enter contact"  />
            
          </div>

          <div className="form-group">
            
            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control" placeholder="Enter Address"  />
            
          </div>

          
          
          
          <button type="submit" className="btn btn-primary">
            UPDATE
          </button>
        </form>

      </div>
                </div>
            </div>
        
      </div>
    </Layout>
  );
};

export default Profile;
