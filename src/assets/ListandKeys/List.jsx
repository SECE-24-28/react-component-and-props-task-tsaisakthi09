import {useState} from "react";

export default function List() {
    const arr = ["text1", "text2", "text3"];

    return (
        <div>
            <h1>List Example</h1>
            <ul>
                {arr.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}