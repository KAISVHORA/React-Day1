import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserBybt } from "../services/userService";

import { request } from "../../../../services/apiClient"
console.log(await request('/users'))

function UserDetailsPage(user) {
  const [users, setUser] = useState([]);
  const [load, setLoad] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function use() {
      try {
        setLoad(true);
        setError("");

        const data = await getUserBybt({ id: users, signal: controller.signal });
        setUser(data);

      } catch (error) {
        if (!error.name !== "AbortError") setError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoad(false);
      }
    }

    use();
    return () => controller.abort();
  }, [user]);


  if (load) return <p>Loading product...</p>
  if (error) return <p>Error failed</p>

  return (
    <div>
      <Link to="/users">← Back to products</Link>
    </div>
  )
}

export default UserDetailsPage