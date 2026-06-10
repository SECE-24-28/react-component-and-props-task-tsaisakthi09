//text nah show aaganum then password nah hide

import {useState} from 'react';

export default function TextPass(){
    const[show,setShow] = useState(false);

    function tooglePassword(){
        setShow(!show);
    }

    return(
        <div>
            <input type={show? "text" : "password"}
            placeholder="Enter password"  />

            <button onClick={tooglePassword}> {show? "Hide" : "Show"} </button>
        </div>


    );
}