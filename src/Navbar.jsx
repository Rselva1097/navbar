import React from 'react';
import { links,social } from './data';
import { FaBars } from 'react-icons/fa';


import logo from '../public/images/logo.svg';


const Navbar = () => {
   const linksContainerRef = React.useRef(null);
   const linksRef = React.useRef(null);
   const [toggle,setToggle]=React.useState(false);


  const linkStyles = {
    height: toggle
      ? `${linksRef.current.getBoundingClientRect().height}px`
      : '0px',
  };
   
  return (
    <nav className="navbar">
      <div className='nav-center'>
         <div className='nav-logo'>
            <img src={logo}></img>
            <button className='nav-toggle' onClick={()=>setToggle(!toggle)}><FaBars></FaBars></button>
         </div>
         <div className='links-container' 
         ef={linksContainerRef}
          style={linkStyles}
         >
            <ul className='nav-links' ref={linksRef}>
               {links.map((link)=>{
                  const {id,url,text}=link;
                  return <li key={id} >
                     <a href={url}>{text}</a>
                  </li>
               })}
            </ul>
         </div>

         <ul className='nav-social-links'>
            {social.map((link)=>{
               const {id,url,icon}=link;
               return <li key={id}>
                    <a href={url} >{icon}</a>
               </li>
            })}
            </ul>
      </div>
   
    </nav>
  );
};

export default Navbar;