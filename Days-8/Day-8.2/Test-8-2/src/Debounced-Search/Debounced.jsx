import { useEffect, useRef, useState } from "react"
import "./Debounced.css"
import { useSearchParams } from "react-router-dom";

function Debounced() {
    const [params, setParams] = useSearchParams();
    // STEP 1: Read URL
    const query = params.get("q") || "";
    const [searchs, setSearchs] = useState(query);
    const [users, setUsers] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState("");
    // const filteredUsers = users[];

    const timeRef = useRef(null);

    // TODO 1: Fetch all users
    useEffect(() => {
        const controllber = new AbortController();

        async function Search() {
            try {
                setLoad(false)
                setError("")

                const response = await fetch("https://dummyjson.com/users?limit=10");
                if (!response.ok) {
                    throw new Error(`Error Fail ${response.status}`,
                        { signal: controllber.signal }
                    )
                }
                const data = await response.json();
                console.log(data);
                console.log(data.users.length);

                setUsers(data.users)

            } catch (error) {
                if (error.name !== "AbortError") setError(error.message);
            } finally {
                if (!controllber.signal.aborted)
                    setLoad(false);
            }
        }
        Search();

        return () => controllber.abort();
    }, []);

    // STEP 3: Restore input when URL changes

    useEffect(() => {
        clearTimeout(timeRef.current);
        setSearchs(query);

        return () => clearTimeout(timeRef.current)
    }, [query]);

    // STEP 4: Handle debounced search
    function handleSearch(value) {
        setSearchs(value);
        console.log(value);

        clearTimeout(timeRef.current);
        console.log("Previous timer cancelled");

        // Start new timer

        timeRef.current = setTimeout(() => {
            setParams((previous) => {
                const next = new URLSearchParams(previous);
                if (value.trim()) {
                    next.set("q", value)
                } else {
                    next.delete("q");
                }
                return next;
            }, { replace: true })
            console.log("Debounce completed:", value);
        }, 500);
    }

    // STEP 5: Clear search immediately

    function handleClear() {
        clearTimeout(timeRef.current);

        setSearchs("");

        setParams((previous) => {
            const next = new URLSearchParams(previous);

            next.delete("q");

            return next;
        }, { replace: true });

        console.log("Search cleared");
    }

    // STEP 6: Filter using URL query
    const filteredUsers = users.filter((user) => {
        const fullName =
            `${user.firstName} ${user.lastName}`;

        return fullName
            .toLowerCase()
            .includes(query.trim().toLowerCase());
    });

    // STEP 7: Debug
    console.log("Input State:", search);
    console.log("URL Query:", query);
    console.log("Filtered Users:", filteredUsers.length);

    console.table(
        filteredUsers.map((user) => ({
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            age: user.age,
        }))
    );


    return (
        <>
            <div className="containers">
                <h2>Debounced :-</h2>
                <div className="search-bar">
                    <input
                        type="search"
                        value={searchs}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Search name..."
                    />
                </div>
                <button onClick={handleClear}>Clear</button>
                {/* TODO 6: Display users */}
            </div>
            {searchs !== query && (
                <p className="waiting">Waiting to update search...</p>
            )}

            {load ? (
                <p>Loading users...</p>

            ): error ? (
                
            )}


        </>
    )
}

export default Debounced