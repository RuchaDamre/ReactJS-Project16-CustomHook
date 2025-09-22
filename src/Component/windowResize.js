import React from "react";

export default function useWindowResize() {
    const [size, setSize] = React.useState({ width: window.innerWidth, height: window.innerHeight, });
    React.useEffect(() => {
        function handleSize() {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }
        window.addEventListener('resize', handleSize);

        return () => {
            window.removeEventListener('resize', handleSize);
        }
    }, []);

    return size;
}