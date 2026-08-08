import { Outlet } from "@tanstack/react-router"
import Navbar from "../Navbar"


const GlobalLayout = () => {
  return (
    <div>
      <Navbar/>
      <Outlet />
    </div>
  )
}

export default GlobalLayout
