import React from 'react';
import './Header.css';

export const Header = (props) => {
    return (
        <div className="head-container">
            <img
                src="https://user-images.githubusercontent.com/26179770/106359099-693e3380-6336-11eb-8069-9e36f25de5ca.png"
                alt="headerImage"
                className="head-image"
            />
            <h1 className="head-text">{props.headerTitle}</h1>
        </div>
    );
};
