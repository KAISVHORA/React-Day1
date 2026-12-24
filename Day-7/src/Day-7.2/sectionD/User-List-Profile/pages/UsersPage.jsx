import { useEffect, useState } from "react";
import { getUser, getUserBybt } from "../services/userService";
import UserCard from "../components/UserCard";
// import { request } from "../services/apiClient"
// console.log(await request('/users'));

function UsersPage() {
  const [users, setUser] = useState([]);
  const [load, setLoad] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();


    async function setusers() {
      try {
        setLoad(true)
        setError("")

        // const data = await getUserBybt({ id: users, signal: controller.signal });
        const data = await getUser({limit: 20, signal: controller.signal });
        setUser(data.users);

      } catch (error) {
        if (!error.name !== "AbortError") setError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoad(false);
      }
    }
    setusers();
    return () => controller.abort();
  }, [])

  if (load) {
    return <p>Loading users...</p>
  }
  if (error) {
    return <p>{error}</p>
  }

  return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </>
  )
}

export default UsersPage