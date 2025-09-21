import React from 'react';
import Footer from './footer';
import Header from './header';
import {Helmet} from "react-helmet";
import { Link } from 'react-router-dom';

import { Toaster } from 'react-hot-toast';


const layout = ({children,title,description,keywords,author}) => {
  return (
    <div>
      <Helmet>
                <meta charSet="utf-8" />
                
  <meta name="description" content={description} />
  <meta name="keywords" content={keywords} />
  <meta name="author" content={author} />



                <title>{title}</title>
                
            </Helmet>
        <Header/>
        <main style = {{minHeight: '70vh'}}>
        <Toaster />
    
        {children}
        </main>
        <Footer />
      
    </div>
  );
};

layout.defaultProps = {
  title: "Coffee Cup",
  description: "mern stack project",
  keywords:"mern,react,node,mongodb",
  author:"iqra_15",
}

export default layout;
