import { useEffect, useState } from "react";
import { getUser } from "./Service/userService";
// console.log(await getUser({ limit: 20 }));

// import { request } from "./Service/apiClient";

// console.log(await request("/user"));

function App() {
  const [user, setUser] = useState([]);
  const [load, setLoad] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {

      try {
        setLoad(true);
        setError("");

        const data = await getUser({ limit: 10, signal: controller.signal });
        setUser(data.users);

        // console.log(data.users)
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoad(false);
        }
      }
    }
    loadUsers();

    return () => {
      controller.abort();
    }

  }, []);


  if (load) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }
  if(user.length === 0){
    return <p>No users found.</p>
  }

  return (
    <div className="container">
      <div className="cards">
        {user.map((use) => (
          <div key={use.id}>
            <article className="center">
              <h1 className="title-radio">{use.firstName.at()}</h1>
              <h2 className="title">{use.id}:- {use.firstName} {use.lastName}</h2>
              <p className="title-blue"><strong>Address:-</strong> {use.address.city} <br /> <strong>{use.address.country}</strong></p>
              <h3 className="title">Age:- {use.age}</h3>
            </article>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App;