import { useState } from "react";
import {useNavigate} from "react-router-dom";
 function Blog({addBlog}){
    const[title,setTitle]=useState("");
    const[body,setBody]=useState("");
     const navigate =useNavigate();
     const handleSubmit =(e)=>{
        e.preventDefault();
        addBlog({title,body});
        navigate("/blogs");

    };
     return(
        <div>
            <h2>Creat Blog</h2>
            <form onSubmit={handleSubmit}>
                <input 
                 type="text"
                 placeholder="Enter Title"
                 value={title}
                 onChange={(e)=>setTitle(e.target.value)}
                />
                <br/><br/>
                <textarea
                 placeholder="Enter Body "
                 value={body}
                 onChange={(e)=>setBody(e. target.value)}
                />
                <button type="submit"> submit </button>


            </form>
        </div>
     )

 }
 export default Blog;