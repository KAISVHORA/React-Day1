import { useEffect, useState } from "react";

function SectionD() {
    const [products, setProducts] = useState([]);
    const [load, SetLoad] = useState(false);
    const [error, Seterror] = useState("");

    useEffect(() => {
        async function Products() {

            try {
                SetLoad(true);
                Seterror("");
                const response = await fetch("https://dummyjson.com/users?limit=12");

                if (!response.ok) {
                    throw new Error(` Status (${response.status})`)
                }

                const data = await response.json();
                console.log(data.users)
                setProducts(data.users);
            } catch (err) {
                Seterror(err.message);
            } finally {
                SetLoad(false);
            }
        };

        Products();
    }, [])

    if (!load && !error && products.length === 0) return <p>No products found</p>

    return (
        <div className="container">
            <h1 className="title-center">Exercise 1: User Directory</h1>
            <div className="cards">
                {load && (
                    <h2>Loading....</h2>
                )}

                {error && (
                    <h2>{error}</h2>
                )}

                {!load && !error && products.map((product) => (
                    <article key={product.id}>
                        <div className="image-cards">
                            <img src={product.image} />
                            <h2 className="title-radius">{product.firstName.at()}</h2>
                        </div>
                        <h2>{product.firstName + " " + product.lastName}</h2>
                        <h5>Email:- {product.email}</h5>
                        <p><strong>Company:- </strong>{product.company.name}</p>
                    </article>
                ))}
            </div>
        </div>
    )
};



function PostComments() {
    const [posts, setPosts] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState("");

    const [comment, setComment] = useState({});
    const [loadcomment, setLoadcomment] = useState({});

    useEffect(() => {
        async function FetchPost() {

            try {
                setLoad(true);
                setError("");

                const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")

                if (!response.ok) {
                    throw new Error("Failed to fetch posts");
                }

                const data = await response.json();
                setPosts(data);


            } catch (error) {
                setError(error.message)
            } finally {
                setLoad(false)
            }
        }
        FetchPost()
    }, []);


    async function postCommont(id) {

        // if (!comment[id]) {
        //     return;
        // }

        try {
            setLoadcomment((prev) => ({
                ...prev,
                [id]: true,
            }));

            const response = await fetch(
                `https://jsonplaceholder.typicode.com/posts/${id}/comments`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch comments")
            }

            const data = await response.json();

            setComment((prev) => (
                {
                    ...prev,
                    [id]: data,
                }
            ))

        } catch (error) {
            console.log(error)
        } finally {
            setLoadcomment((prev) => ({
                ...prev,
                [id]: false,
            }))
        }
    }



    if (load) {
        return <h2>Loading post...</h2>
    }
    if (error) {
        return <h2>{error}</h2>
    }


    return (
        <div className="container">
            <div className="cards">
                {posts.length === 0 ? (
                    <p>No posts found.</p>
                ) : (
                    posts.map((post) => (
                        <article key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>
                            <button onClick={() => postCommont(post.id)}>View comments</button>

                            {loadcomment[post.id] && (
                                <p>Loading...</p>
                            )}

                            {comment[post.id] && (
                                <div>
                                    <h3>Comments</h3>
                                    {comment[post.id].map((comments) => (
                                        <div key={comments.id}>
                                            <h4>{comments.name}</h4>
                                            <p>{comments.body}</p>
                                            <small>{comments.email}</small>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </article>
                    ))
                )}
            </div>
        </div>
    )
}



function External() {
    return (
        <>
            {/* <Posts /> */}
            <SectionD />
            <PostComments />
        </>
    )
}
export default External;