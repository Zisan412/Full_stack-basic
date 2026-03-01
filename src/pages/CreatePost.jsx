import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const CreatePost = () => {
const navigate = useNavigate()
  const HandleSubmit = async (e) => {
  
    e.preventDefault()
    
    const formData = new FormData(e.target)
      axios.post('http://localhost:3000/create-post', formData)
      .then((res) => {
        navigate('/feed')
        alert('Post created successfully')
      })
      .catch((err) => {
        console.error(err)
        alert('Error creating post')
      })
    }
  return (

    <section className='create-post-section'>
        <h1>Create New Post</h1>
        <form onSubmit={HandleSubmit}>
            <input type="file" name="image" id="" accept='image/*' />
            <input type="text" name="caption" id="" placeholder='Enter a caption for your post' required />
            <input type="submit" value="Submit" />
        </form>

    </section>
  )
}

export default CreatePost