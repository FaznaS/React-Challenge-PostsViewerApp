const Card = (post) => {
  return (
    <div className='post-container'>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  )
}

export default Card