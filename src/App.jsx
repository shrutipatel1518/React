import React from 'react'
import './app.css'
// import { useState } from 'react'
// import React ,{ useState } from 'react'
// import Chome from './Chome'
// const App = () => {
// //   let [count , setCount]=useState(0)
// //   function fun1(){
// //     setCount(count+1) 
// //   }
// //   return (
// //     <div><h3>{count}</h3>
// //     <button onClick={fun1}>click</button>
// //     </div>
// //   )  

// //   let [color,setColor] = useState("black")
// //   function fun1(){
// //     setColor("green")
// //   }
// //   return(
// //     <div style={{backgroundColor:color,height:"100vh"}}>
// //       <button onClick = {fun1}>green</button>
// //     </div>
// //   )
// // }
// return (
// <div><Chome/></div>
// )
// }
// // const Home = () => {
// //   return(
// //     <div>hmmmmm</div>
// //   )
// // }


import User from "./User";
function App(){
    return(
        <div>
            <User name="shruti"></User>
            <User name = "hina"></User>
            <User name = "hinata"></User>
        </div>
        
    )
}
export default App

