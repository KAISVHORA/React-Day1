import { useEffect, useState } from "react";

// function Demo() {
//     const [user, setUser] = useState(null);
//     console.log(user);

//     useEffect(() => {
//         fetch("https://dummyjson.com/users/1")
//             .then((rev) => rev.json)
//             .then(setUser)
//     }, []);

//     return (
//         <div>
//             {user ? (
//                 <h1>{user.firstName}</h1>
//             ) : (
//                 <h1>Loading...</h1>
//             )}
//         </div>
//     )
// }

const query = "red shoes & bags";
const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`;
console.log(url);


function DemoOne() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((r) => r.json())
            .then((d) => setData(d.products))
    }, [])

    return <p>{data.length}</p>;
};


function Demo() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch("https://dummyjson.com/products/1")
            .then((rev) => rev.json)
            .then(setUser)
    }, []);

    return (
        <div>
            <h1>
                {user.firstName}
            </h1>
            <DemoOne />
        </div>
    )
};

function SectionC() {
    // console.log("A");
    // fetch("https://dummyjson.com/products/1").then(() => console.log("C"));
    // console.log("B");
    return (
        <>
            <Demo />
        </>
    )
}

export default SectionC;