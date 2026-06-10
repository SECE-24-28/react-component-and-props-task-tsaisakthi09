import {useState} from 'react';

export default function EventHandling() {
    const{text,setText}=useState("");
    function handleChange(event){
        setText(event.target.value)
    }
    return(
        <div>
        <input type="text" placeholder="Enter text" onChange={handleChange} />
        <h1>{text}</h1>
        </div>      
    )
}