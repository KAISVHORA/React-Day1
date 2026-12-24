import { useEffect, useState } from "react"



function Sortable() {
    const [users, setUsers] = useState([]);
    const [sortkey, setSortkey] = useState("name");
    const [sortDirection, setSortDirection] = useState("asc");
    const [load, setLoad] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controllber = new AbortController();

        async function fetchUsers() {
            try {
                const response = await fetch(
                    "https://dummyjson.com/users?limit=30",
                    { signal: controllber.signal }
                )

                if (!response.ok) {
                    throw new Error(`Fail Tabel ${response.status}`)
                }

                const data = await response.json();
                // setUsers(data.users);
                // console.log(data);
                // console.log(data.users);

                const formattedusers = data.users.map((user) => ({
                    id: user.id,
                    name: `${user.firstName} ${user.lastName}`,
                    age: user.age,
                    city: user.address.city
                }))
                setUsers(formattedusers);
                console.table(formattedusers);
            } catch (error) {
                if (error.name !== "AbortError")
                    setError(error.message)
            } finally {
                if (!controllber.signal.aborted)
                    setLoad(false);
            }
        }

        fetchUsers();

        return () => controllber.abort();
    }, []);


    function handleSort(key) {
        console.log(key);

        if (sortkey === key) {
            setSortDirection((prev) =>
                prev === "asc" ? "desc" : "asc"
            );
        }
        else {
            setSortkey(key);
            setSortDirection("asc")
        }
    }

    const sortedUsers = [...users].sort((a, b) => {
        const valueA = a[sortkey];
        const valueB = b[sortkey];

        let result;

        if (typeof valueA === "number") {
            result = valueA - valueB;
        } else {
            result = valueA.localeCompare(valueB);
        }

        return sortDirection === "asc" ? result : -result;

    });

    // console.log(sortkey);
    // console.log(setSortDirection);
    // console.log(sortedUsers);

    function getArrow(key) {
        if (sortkey !== key) return "";
        return sortDirection === "asc" ? "A" : "B";
    }

    if (load) return <p>Loading users...</p>;
    if (error) return <p role="alert">Error: {error}</p>;

    return (
        <div className="sortable-table">
            <h2 className="sortable-table__title">Sortable users</h2>
            <p className="sortable-table__count">Total users: {users.length}</p>
            <table className="sortable-table__table">
                <thead>
                    <tr>
                        {["name", "age", "city"].map((key) => (
                            <th
                                key={key}
                                scope="col"
                                aria-sort={
                                    sortkey === key
                                        ? sortDirection === "asc"
                                            ? "ascending"
                                            : "descending"
                                        : "none"
                                }>
                                <button className="sortable-table__sort-button" onClick={() => handleSort(key)}>
                                    {key.toUpperCase()} {getArrow(key)}
                                </button>
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {sortedUsers.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>{user.city}</td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default Sortable

{/* {users.map((user) => (
    <tr key={user.id}>
        <td>{user.firstName} {user.lastName}</td>
        <td>{user.age}</td>
        <td>{user.address.city}</td>
    </tr>
))} */}