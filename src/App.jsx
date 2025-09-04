
 import axios from 'axios';
import React, { useEffect, useState } from 'react'
 
 export default function App() {
  const[title,settitle]=useState("");
  const[body,setbody]=useState("");
  const[todo,settodo]=useState([])
  const[loading,setloading]=useState("")
  const[error,seterror]=useState("")
  const[editing,setediting]=useState(null)

  useEffect(()=>{
    const fetchdata= async()=>{
      try{
        setloading(true);
      const resp = await axios.get("http://localhost:2001/todos")
      settodo(resp.data)
    }
    catch(erro){seterror(erro.message)
    }finally{setloading(false)}
  }
    fetchdata()
},[]);
  const onhandle=async()=>{
    const newpost={title:title,body:body,user:1};
    try{
      if(editing){
        const res=await axios.put(`http://localhost:2001/todos/${editing}`,newpost)
       settodo((prev)=>prev.map((item)=>(item.id === editing?res.data:item)))
      setediting(null);
      }
      else{
    const res= await axios.post("http://localhost:2001/todos",newpost)
        settodo((prev)=>[...prev,res.data])
          console.log(res.data)
    }    }
    catch (erro){console.error(erro)} 
    settitle("")
    setbody("")
  };
  const del=async(id)=>{
    try{
const res= await axios.delete(`http://localhost:2001/todos/${id}`)
 settodo((prev)=>prev.filter((it)=>it.id!==id))

    }catch{}
  }
  
if(loading)return <h2>Loading...</h2>;
if(error) return <h2 style={{color:"red"}}> Error </h2>
   return (
     <div>
      <input type="text" placeholder='enter the title' value={title} onChange={(e)=>settitle(e.target.value)} /> <br />
      <textarea placeholder='enter the body' value={body} onChange={(e)=>setbody(e.target.value)} /> <br />
      <button onClick={onhandle} >{editing ? "update post":"add post" }</button>
        <ul>{todo.map((u)=> <li key={u.id} ><strong>{u.title}</strong> {u.body}<button onClick={() => {setediting(u.id);settitle(u.title);setbody(u.body);}} >edit</button>
<button onClick={()=>del(u.id) } style={{color:"red"}} >delete</button>
</li> )}</ul>
     </div>
   )
 }
 
