import React from "react";

export default function useClickOutside(ref, setStatus) {
    React.useEffect(() => {
        function clickoutside(e) {
            if (ref.current && !ref.current.contains(e.target))
                setStatus(false);
        }
        document.addEventListener("mousedown", clickoutside);
        document.addEventListener("touchstart", clickoutside);

        return () => {
            document.removeEventListener("mousedown", clickoutside);
            document.removeEventListener("touchstart", clickoutside);
        };
    }, [setStatus, ref]);
}