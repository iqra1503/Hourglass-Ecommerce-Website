import React from 'react'
import Layout from './../components/layout/layout';

const Policy = () => {
  return (
    <Layout title={"Privacy-Policy"}>
      <div className='row privacy-policy'>
        <div className='col-md-6'>
          <img 
            src="/images/contactus.jpeg" // Make sure to add this image to your public/images folder
            alt="Privacy Policy" 
            style={{ width: "100%", padding: "10px" }}
            className="privacy-image"
          />
        </div>
        <div className='col-md-6'>
          <h1 className='bg-dark p-2 text-white text-center'>PRIVACY POLICY</h1>
          <div className='policy-content'>
            <p>
              At Coffee Cup, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
            <h4>Information We Collect</h4>
            <p>
              We may collect personal information such as your name, email address, phone number, and payment details when you register, place an order, or subscribe to our newsletter.
            </p>
            <h4>How We Use Your Information</h4>
            <p>
              We use the information we collect to process your orders, improve our services, communicate with you, and personalize your experience.
            </p>
            <h4>Data Security</h4>
            <p>
              We implement security measures to protect your personal information from unauthorized access, alteration, or disclosure.
            </p>
            <h4>Cookies</h4>
            <p>
              Our website uses cookies to enhance your experience. You can choose to disable cookies through your browser settings.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Policy;
