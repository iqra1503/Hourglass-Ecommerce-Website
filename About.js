import React from 'react'
import Layout from './../components/layout/layout';

const About = () => {
  return (
    <Layout title={"Know About Us!"}>
 <div className='row aboutus'>
        <div className='col-md-6'>
          <img 
            src="/images/about.jpeg"
            alt="About Us" 
            style={{ width: "100%", padding: "10px" }}
          />
        </div>
        <div className='col-md-6'>
          <h1 className='bg-dark p-2 text-white text-center'>ABOUT US</h1>
          <p className='text-justify mt-2'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.<br />
            Ducimus officiis obcaecati esse tempore unde ratione,<br />
            eveniet mollitia, perferendis eius temporibus dicta blanditis<br />
            doloremque explicabo quasi sunt vero optio cum aperiam<br />
            vel consectetur! Laborum enim accusantium atque,<br />
            excepturi sapiente amet! Tenetur ducimus aut commodi<br />
            illum quidem neque tempora nam.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default About;
