// import { useState } from "react"
// import '../css/Login.css'
// import LoginPage from "../../Redux/Auth/loginPage"
// const Login = () => {
//     const [username, setUsername] = useState("")
//     const [password, setPassword] = useState("")

//     return (
//         <>
//             <div className="loginPage">
//                 <h2>הכנס שם משתמש</h2>
//                 <input
//                     className="username"
//                     onChange={(e) => setUsername(e.target.value)}
//                     value={username} 
//                     placeholder="הכנס שם משתמש"
//                 />
                
//                 <h2>הכנס סיסמא</h2>
//                 <input
//                     className="password"
//                     onChange={(e) => setPassword(e.target.value)}
//                     value={password} 
//                     placeholder="הכנס סיסמא"
//                 />
           
//             <button onClick={LoginPage} className="butten-login">התחברות</button>
//              </div>
//         </>
//     )
// }
// export default Login