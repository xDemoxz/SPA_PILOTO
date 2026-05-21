import { Login } from "../pages/login"
import { Home } from "../pages/home"
import { Contact } from "../pages/contact"

const routes = {
  "/": Login,
  "/home": Home,
  "/contact": Contact,
}

export const router = () => {

  const path = window.location.pathname

  const app = document.querySelector("#app")

  const page = routes[path] || Login

  app.innerHTML = page()
}