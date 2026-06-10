import { useState } from "react";

export default function Change() {
    const [count,setcount] = useState(0);
    return(
        <div>
            <h1>Count: {count} </h1>
            <button onClick={() => (setcount(count+1))}>
                +
        </button>
        <button onClick={() => (setcount(count-1))}>
                -
        </button>
        </div>
    )

}
