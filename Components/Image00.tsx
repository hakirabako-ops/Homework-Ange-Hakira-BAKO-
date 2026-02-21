"use client";
import React from "react";
import Image from "next/image";
const Image00 = ({width,height}) => {
    return (
        <div>
            <Image src="/2ie.jpg" alt="2ie Image" width={width} height={height} />
        </div>
    );
}

export default Image00;