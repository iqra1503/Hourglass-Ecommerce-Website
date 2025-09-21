import React from 'react';
import {BiMailSend,BiPhoneCall,BiSupport} from 'react-icons/bi';
import Layout from './../components/layout/layout';

const Contact = () => {
  return (
    <Layout title={"Free To Contact Us!"}>
      <div className = 'row contactus'>

    
    
      <div className="contact-image-container">
          <img 
            src="/images/contactus.jpeg" 
            alt="Contact Us" 
            style={{ width:"100%"}}
            className="contact-image"
          />
        </div>
    
        <div className = 'col-md-4'>
            <h1 className = 'bg-dark p-2 text-white text-center'>CONTACT US</h1>
            <p className = 'text-justify mt-2'>Any query and info about product,feel free to contact us.</p>
            <p className = 'mt-3'><BiMailSend /> : www.helpcoffee.com</p>
            <p className = 'mt-3'><BiPhoneCall /> : 01575790123</p>
            <p className = 'mt-3'><BiSupport /> : 012-345-678 (Toll Free) </p>

        </div>
      </div>
    </Layout>
  )
}

export default Contact;
