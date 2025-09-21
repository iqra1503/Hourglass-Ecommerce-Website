import React from 'react';
import {NavLink,Link} from 'react-router-dom';
//import { GiCoffeeCup } from 'react-icons/gi';
import { IoHourglassOutline } from "react-icons/io5";
import {useAuth} from "../../context/auth";
import { useCart } from '../../context/cart';
import toast from "react-hot-toast";
import SearchInput from '../Form/SearchInput';
import useCategory from '../../hooks/useCategory';
import  {Badge} from 'antd';
import '../../styles/Header.css';




const Header = () => {
  const [auth,setAuth] = useAuth();
  const categories = useCategory();
  const [cart,setCart] = useCart();

  const handleLogout = () => {
    setAuth({
      ...auth,user:null,token:''
    })
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
  }
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
      <Link to='/' className="navbar-brand">
        <  IoHourglassOutline /> Hourglass </Link>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

<SearchInput />

        <li className="nav-item">
          <NavLink to='/'className="nav-link"  >Home</NavLink>
        </li>

        
     <li className="nav-item dropdown">
  <a className="nav-link dropdown-toggle" href="/categories"  data-bs-toggle="dropdown" >
    Categories
  </a>
<ul className="dropdown-menu">

<li>
  <Link className='dropdown-item' to={"/categories"}>
    All Categories
  </Link>
</li>

  {categories.map(c => (

     <li>
        <Link to={`/category/${c.slug}`} className="dropdown-item" >
          {c.name}
        </Link>
        </li>



  ))}

  </ul>
  
</li>

        
        
        

        {
          !auth.user ? (<>
          

          <li className="nav-item">
          <NavLink to='/register' className="nav-link" href="#">Register</NavLink>
        </li>

        <li className="nav-item">
          <NavLink to='/login' className="nav-link" href="#">Login</NavLink>
        </li> 
          </>)  :  (<>


            <li className="nav-item dropdown">
              
  <NavLink className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
    {auth?.user?.name}
  </NavLink>
  <ul className="dropdown-menu">
    <li><NavLink to = {`/dashboard/${
      auth?.user?.role === 1 ? "admin" : "user"
    }`} 
    className="dropdown-item">Dashboard</NavLink></li>

    <li>
    <NavLink onClick={handleLogout} to='/login' className="dropdown-item" href="#">Logout</NavLink>

    </li>

    
  </ul>
</li>

          
           
          </>)
        }

        <li className="nav-item">
          <Badge count={cart?.length} showZero>
          <NavLink to='/cart' className="nav-link" >Cart </NavLink>
          </Badge>
          
        </li>
      
      </ul>
      
    </div>
  </div>
</nav>

    
    </>
  );
};

export default Header;
