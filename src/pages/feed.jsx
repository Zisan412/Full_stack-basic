import React,{useState,useEffect} from 'react'
import axios from 'axios'
const deletePost = async (id) => {
    try {
        await axios.delete(`http://localhost:3000/posts/${id}`)
        window.location.reload()
    } catch (error) {
        console.error("Error deleting post:", error)
    }
}

const Feed = () => {
    const [posts, setPosts] = useState([{
        
        _id: "1",
        image: "https://ik.imagekit.io/zisan/image_apiFagBfy.jpg",
        caption: 'This is the first post',
    }
    ])
    
useEffect(() => {
    axios.get('http://localhost:3000/posts')
    .then((res)=>{
        setPosts(res.data.posts)
    })
}, [])
  return (
    <section className='feed-section'>
{
    posts.length > 0 ? (
        posts.map((post) => (
            <div key={post._id} className='post-card'>
                <img src={post.image} alt={post.caption} />
                <p>{post.caption}</p>
                <input type="button" value="Delete" onClick={() => deletePost(post._id)} className="delete-button" />
            </div>
        ))
    ) : (
        <p>No posts available</p>
    )
}
    </section>

  )
}


export default Feed