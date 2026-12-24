import { Link } from "react-router-dom"

function UserCard({ user }) {
  return (
    <>
      <h1>UserCard</h1>
      <article>
        <h2>{user.name}</h2>
        <h3>Email:- {user.email}</h3>
        <Link to={`/users/${user.id}`}>
          View Profile
        </Link>
      </article>
    </>
  )
}

export default UserCard