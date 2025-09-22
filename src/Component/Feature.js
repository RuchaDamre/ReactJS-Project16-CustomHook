import React from "react";
import useFetch from "./fetch";
import './feature.css';
import useClickOutside from "./clickOutside";
import useWindowResize from "./windowResize";

function Feature() {

    const title = useFetch('https://dummyjson.com/products');

    const divRef = React.useRef();
    const [status, setStatus] = React.useState(false);
    useClickOutside(divRef, () => setStatus(false));

    const size = useWindowResize();
    const { width, height } = size;

    return (
        <>
            <h2>Use Fetch Hook</h2>
            {title}

            <h2>Use Click Outside Hook</h2>
            {status ? (<div ref={divRef}><h3>This is a random content</h3><p>Please click outside of this to close this. It won't close if you click inside of this content.</p></div>) : (<button id="btn" onClick={() => setStatus(true)}>Show Content</button>)}

            <h2>Use Window Resize Hook</h2>
            <p>Width is {width}</p>
            <p>Height is {height}</p>
        </>
    )
}

export default Feature;