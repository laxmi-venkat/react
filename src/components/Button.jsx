import React from 'react';
import {Link} from 'react-router-dom'
import './Button.css'
 function Button(){
    return(
        <Link to="Signup">
             <button className='btn'>signUp</button>  
        </Link>
    )

 }
 export default Button;