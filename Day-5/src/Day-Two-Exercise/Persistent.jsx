import { useEffect, useRef, useState } from "react"


function Persistent() {
    const [show, setShow] = useState("");
    const [saveAt, setSaveAt] = useState("");
    const inpuRef = useRef(null);
    const hideTimer = useRef(null);

    useEffect(() => {
        const saveNote = localStorage.getItem("my-note");

        if (saveNote !== null) {
            setShow(saveNote);
        }

        inpuRef.current?.focus();

        return () => clearTimeout(hideTimer.current);
        
    }, []);

    function handevent() {
        localStorage.setItem("my-note", show);

        const time = new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit"
        });

        setSaveAt(time);

        clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => {
            setSaveAt("");
            hideTimer.current = null;
        }, 5000);
    }

    return (
        <div className="container">
            <h2 className="title-heading">3: Persistent Notes</h2>
            <div className="cards cards-items card-width">
                <textarea
                    ref={inpuRef}
                    value={show}
                    onChange={(event) => setShow(event.target.value)}
                    placeholder="Write your notes here..."
                />
                <button onClick={handevent}>Save</button>
                {saveAt && (
                    <p>Saved at {saveAt}</p>
                )}
            </div>
        </div>
    );
};

export default Persistent