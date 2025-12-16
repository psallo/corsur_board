import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import PostList from "./components/PostList"
import PostDetail from "./components/PostDetail"
import PostForm from "./components/PostForm"
import "./App.css"

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/new" element={<PostForm />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/posts/:id/edit" element={<PostForm />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
