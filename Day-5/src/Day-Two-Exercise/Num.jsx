import { useState } from "react"


function Num() {
    const [num, setNum] = useState([2, 3, 5, 4, 1]);

    function handleAddRandom() {
        const totalRandom = (Math.floor(Math.random() * 100) + 1);
        setNum((prev) => [...prev, totalRandom]);
    };

    function handleAddRemove() {
        setNum((prev) => prev.slice(1));
    };

    function handleAddSort() {
        setNum((prev) => [...prev].sort((a, b) => a - b));
    };

    function handleAddDouble() {
        setNum((prev) => (prev.map(n => n * 2)))
    };

    return (
        <>
            <div className="container">
                <h2 className="title-heading">2: Immutable List Operations</h2>
                <div className="cards card-width cards-items">
                    <h2>{num}</h2>
                    <button onClick={handleAddRandom}>Random</button>
                    <button onClick={handleAddSort}>Sort</button>
                    <button onClick={handleAddDouble}>Double</button>
                    <button onClick={handleAddRemove}>Remove</button>
                </div>
            </div>
        </>
    )
}

export default Num