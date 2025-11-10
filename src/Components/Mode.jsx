import React, {useState} from "react";

function Mode(){
    const [isDark, setIsDark] = useState(false);

    return(
        <>
            <div className={isDark? "dark" : "light"}>
            <button onClick={() => setIsDark(prev => !prev)}>
                { isDark ? "Switch to Light Mode" : "Switch to Dark Mode" }
            </button>
            </div>
        </>
    )
}

export default Mode