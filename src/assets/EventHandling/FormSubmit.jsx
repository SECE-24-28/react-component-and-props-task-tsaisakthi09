import React from 'react';

export default function FormSubmit() {

    function handle(){
        alert("form submitted");
    }
     return(
        <div>
        <form>
        <input type="text"  />
        <button>Submit</button>
        </form>
        
        </div>
     );
    }