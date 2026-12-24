import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import UsersPage from "./pages/UsersPage"
import UserDetailsPage from "./pages/UserDetailsPage"
import NotFound from "./pages/NotFound"
import MainLayout from "./layouts/MainLayout"
import "./app.css"


function Apps() {
  return (
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />}/>
          <Route path="/userpage" element={<UsersPage />}/>
          <Route path="/users/:id" element={<UserDetailsPage />}/>
          {/* <Route path="/userdetailspage" element={<UserDetailsPage />}/> */}
          <Route path="*" element={<NotFound />}/>
        </Route>
      </Routes>
  )
}

export default Apps