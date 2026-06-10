import { useState } from 'react';

export default function ToggleExample() {
    const [change, setChange] = useState(false);

    function changeOver() {
        setChange(!change);
    }

    return (
        <div>
            <h1>{change ? "On" : "Off"}</h1>
            <button onClick={changeOver}>Toggle</button>
        </div>
    );
}