
import Navbar from "./components/navbar"
import { BrowserRouter, Routes , Route } from "react-router-dom"
import Body from "./components/body"
import Profile from "./components/profile"
import Login from "./components/login"
import Store from "./utils/store"
import { Provider } from "react-redux"
import Feed from "./components/feed"
import Logout from "./components/logout"
import Connections from "./components/connections"
import Requests from "./components/requests"
import SignUp from "./components/signup"
function App() {

  return (
    <Provider store = {Store}>
    <BrowserRouter>
<Routes>
  <Route path = '/' element = {<Body/>}>
    <Route path = '/' element = {<Feed/>}></Route>
    <Route path = '/login' element = {<Login/>}></Route>
    <Route path = '/profile' element = {<Profile/>}></Route>
    <Route path = '/logout' element = {<Logout/>} > </Route>
    <Route path ='/connections' element = {<Connections/>} > </Route>
    <Route path ='/requests' element = {<Requests/>} > </Route>
    <Route path ='/signup' element = {<SignUp/>} ></Route>
   </Route> 
</Routes>
</BrowserRouter>
</Provider>
  )
}

export default App
