import { useState } from "react";

export default function Dark() {
    const [dark, setDark] = useState(false);

    function ThemeChange() {
        setDark(!dark);
    }

    return (
        <div
            style={{
                background: dark ? "black" : "white",
                color: dark ? "white" : "black",
                height: "100vh"
            }}
        >
            <h1>{dark ? "Dark Mode" : "Light Mode"}</h1>

            <button onClick={ThemeChange}>
                Change Theme
            </button>
        </div>
    );
}