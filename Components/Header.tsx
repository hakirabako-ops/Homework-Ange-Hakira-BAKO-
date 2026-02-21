"use client";
import react from 'react';
const Header = ({title}) => {
    return (
        <div>
            <h1 className="text-3xl font-bold underline">{title}</h1>
        </div>
    );
}
export default Header;