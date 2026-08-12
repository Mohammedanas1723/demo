// function APP(){
//  let user=[
//   {
//     name:"arun",
//     age:14,
//     isActive:true
//   },
//   {
//     name:"kumar",
//     age:16,
//     isActive:false
//   },{
//     name:"ram",
//     age:18,
//     isActive:true
//   },
//  ]




 
//   return (
//    <div>
//   {/* {user.map((item)=> <div><h1>{item.name}</h1>  {item.isActive ? <h1>online</h1>: <h1>offline</h1>}</div>   )} */}



//    </div>
   
//   )

// }

        //  drak/light mode
// import { useState } from "react";
// function APP(){
//   const [ darkMode,setDarkMode]=useState(true);

//  return(
//   <div 
//   style={{
//      backgroundColor: darkMode ? "#222" : "#fff",
//         color: darkMode ? "#fff" : "#000",
//         height: "100vh",
//         width:"100%",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         transition: "0.3s",
//   }}>
//   <h1>{ darkMode ? "Darkmode":"LightMode"}</h1>
//   <button onClick={()=>setDarkMode(!darkMode)} style={{
//     padding:"10px 20px",
//     cursor:"pointer",
//   fontSize:"18px"
//   }} > switch to {darkMode?"dark":"light"} mode</button>
//   </div>
//  ) 
// }
      //  log in status 

// function APP(){
//   const [isLogin,setIsLogin]=useState(false);
//   return(
//     <div style={{ textAlign: "center", marginTop: "100px"}}>
//       <h1>{isLogin?"WELCOME USER":"PLEASE LOGIN"}</h1>
//       <button onClick={()=>setIsLogin(!isLogin)}>
//         {isLogin?"logout":"login"}
//       </button>
//     </div>
//   )
// }
  //  coount
// function APP(){
//   const [count,setCount]=useState(0);
//   return(
//     <div style={{
//       textAlign: "center", marginTop: "100px"
//     }}>
//       <h1>{count}</h1>
//        <button onClick={()=>setCount(count+1)}>INCREMENT</button>
//     </div>
//   )


// // 1.Get All Names
// Input:
// [
//   {name:"Ajay", age:23},
//   {name:"Ram", age:17}
// ]
// Output:["Ajay","Ram"]
// import { useState } from "react";
// import "./APP.css"
// function APP(){
//   const [ShowModify,SetShowModify]=useState(false);
//   return(
//     <>
//     <button onClick={()=>SetShowModify(!ShowModify)}>
//       {ShowModify?"HIDE MODIFY DATA":"SHOW MODIFY DATA"}
//     </button>
//     <Problemone ShowModify={ShowModify}/>
//     <ProblemTwo ShowModify={ShowModify}/>
//     <AddObj/>
      
//     </>
//   )
// }
// function AddObj(){
//   const[Adduser,setAdduser]=useState([
//      { name: "Ajay", age: 23 },
//     { name: "Ram", age: 17 }
//   ]);
//   const[name,SetName]=useState(" ");
//   const[age,SetAge]=useState(" ");
//     // function
//    const NewUser = () => {
//     setAdduser([
//       ...Adduser,
//       {
//         name,
//         age: Number(age),
//       },
//     ]);

//     setName("");
//     setAge("");
//   };
// return(
//   <>
//   <input type="text"
//   placeholder="ENTER NAME"
//    value={name} 
//    onChange={(e)=>SetName(e.target.value)}/>

//    <input type="Number"
//   placeholder="ENTER AGE"
//    value={age} 
//    onChange={(e)=>SetAge(e.target.value)}/>

//    <button onClick={NewUser}>ADDUSER</button>
//    {Adduser.map((user,index)=>
//   <p key={index}>
//     {user.name}-{user.age}
//   </p>
//   )}
  
//   </>
// )

// }

// function Problemone({ShowModify}) {
//   const Data= [
//     { name: "Ajay", age: 23 },
//     { name: "Ram", age: 17 }
//   ];
 
  
//   return (
  
//    <>
//    <div  className="parent">
//    <h2>ORIGINAL DATA</h2>
//    {
//     Data.map((i)=>< div className="cards">
//     <p>{i.name}</p>
//     <p>{i.age}</p>
//     </div>
//     )
//    }
//    {ShowModify&&(
//     <>
//     <h2>MODIFY DATA</h2>
//    {Data.filter((i)=>i.name).map((i,index)=>(
//     <p key={index} className="cards">{i.name}</p>
//    ))}
//     </>
//    )}
   
  
   
//    </div>
  
//   </>
//   );
// }




// 2.Get Users Age > 18
// Input:
// [
//   {name:"Ajay", age:22},
//   {name:"Ram", age:17}
// ]
// Output:
// [
//   {name:"Ajay", age:22}
// ]
// function ProblemTwo({ShowModify}){
//   const Data= 
// [
//   {name:"Ajay", age:22},
//   {name:"Ram", age:17}
// ]
// const Filterd = Data.filter((i)=>i.age>18)
// return(
//   <div className="parent">
//     <h2>ORIGINAL DATA</h2>
//     {Data.map((i)=><div className="cards"><p >{i.name}</p><p>{i.age}</p></div>)}
//        {ShowModify && (
//         <>
//           <h2>MODIFY DATA</h2>

//           {Filterd.map((i, index) => (
//             <p key={index} className="cards">{i.name}</p>
//           ))}
//         </>
//       )}
//   </div>
// )


// }

// // function Child(){

// //   return(
// //     <>
// //     <h1>anas</h1>
// //     </>
// //   )
// // }



// // function Addobject() {
// //   const [users, setUsers] = useState([
// //     { name: "Ajay", age: 22 },
// //     { name: "Ram", age: 17 },
// //   ]);

// //   const [name, setName] = useState("");
// //   const [age, setAge] = useState("");

// //   const addUser = () => {
// //     setUsers([
// //       ...users,
// //       {
// //         name,
// //         age: Number(age),
// //       },
// //     ]);

// //     setName("");
// //     setAge("");
// //   };

// //   return (
// //     <div>
// //       <input
// //         type="text"
// //         placeholder="Enter Name"
// //         value={name}
// //         onChange={(e) => setName(e.target.value)}
// //       />

// //       <input
// //         type="number"
// //         placeholder="Enter Age"
// //         value={age}
// //         onChange={(e) => setAge(e.target.value)}
// //       />

// //       <button onClick={addUser}>Add User</button>

// //       <hr/>

// //       {users.map((user, index) => (
// //         <div key={index}>
// //           <p>{user.name}</p>
// //           <p>{user.age}</p>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }
// export default APP;
// import { useEffect } from "react";
// function App(){
//   useEffect(()=>{
//     console.log("renderd")
//   },[]);
//   // return  <h1>hello react</h1>
// }
// export default App;
// import { useState,useEffect } from "react";
// function App(){
//   const [count,setCount]=useState(0);
//   useEffect(()=>{
//    document.title=`count${count}`
     
//   },[count]);
//   return(
//     <>
//     <h1>{count}</h1>
//     <button onClick={()=>setCount(count+1)}> INCREASE</button>
//     </>
//   )
// }

// import { useState, useEffect } from "react";

// function App() {
//   const [seconds, setSeconds] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSeconds((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return <h1>{seconds}</h1>;
// }



// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data));
//   }, []);

//   return (
//     <>
//       {users.map((user) => (
//         <h3 key={user.id}>{user.name}</h3>
//       ))}
//     </>
//   );
// }
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Products from "./Products";
import Settings from "./Settings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
             <Route path="/products" element={<Products />} />
            
               <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;