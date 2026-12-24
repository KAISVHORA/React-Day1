import { useEffect } from "react";
import { useState } from "react"
import { useDebounce } from "../Hook/useDebounce";


function SearchBox({ value, onSearch }) {
    const [draft, setDraft] = useState(value);
    const debounced = useDebounce(draft, 400);

    useEffect(() => {
        if(debounced !== value) onSearch(debounced);
    }, [debounced]);

    return (
        <input className="search-input"
            type="name"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Search products..."
        />
    )
}

export default SearchBox;