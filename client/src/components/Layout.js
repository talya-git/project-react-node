import { Outlet } from "react-router-dom"
import Navigation from "../components/Navigation"
import ContactForm from './ContactForm'
const Layout=()=>{
return(
   <div className="main-layout ">
    <div className="header-page">
    <Navigation/>
    </div>
    <div className="main-page">
    <Outlet/>
</div>
<ContactForm></ContactForm>
   </div>
)
}
export default Layout