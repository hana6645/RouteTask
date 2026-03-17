import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Blog from './Blog';
import BlogList from './BlogList';
import BlogDetails from './BlogDetails';

function App() {
  const [blogs,setBlogs] =useState([]);
  const addBlog =(blog)=>{
    setBlogs([...blogs,{...blog,id:Date.now()}]);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
         path="/"
         element ={<BlogList blogs={blogs}/>}
        />
      <Route
       path="/createblog"
       element={<Blog addBlog={addBlog}/>}
      />
      <Route
       path="/blogs"
       element={<BlogList blogs={blogs}/>}
      />
      <Route
       path="/blogs/:id"
       element={<BlogDetails blogs={blogs} />}
      />

        
      </Routes>
    </BrowserRouter>
  )
}

export default App
