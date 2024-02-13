import React, { useState } from "react";

const ToggleBackgroundColor = () => {
    const [backgroundColor, setBackgroundColor] = useState("white");
    const [textColor, setTextColor] = useState("#1b1b1b");
    const [buttonStyle, setButtonStyle] = useState("white");

    return (
        <>
            <h1>Toggle Background Color</h1>
        </>
    );
};

export default ToggleBackgroundColor;