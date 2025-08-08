import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ArticleList.css'
const ArticleList = () => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        const fetchArticles = async () => {
            try {

                const response = await fetch("https://dummyjson.com/posts?limit=40");
                const data = await response.json();
                let allPosts = data.posts;


                const localArticles = JSON.parse(localStorage.getItem('articles')) || [];


                const combined = [...localArticles, ...allPosts];

                setUsers(combined);
            } catch (error) {
                console.error("can't upload data", error);
            }
        };

        fetchArticles();
    }, []);



    return (

        <div className='container'>
            <h1 className="title"> Nos Articles</h1>
            <ul className="post-list">
                {users.map(user => (
                    <li key={user.id} className="post-card">
                        <strong className="post-title">{user.title}</strong>
                        <p className="post-body" style={{ maxHeight: "200px", overflow: 'hidden' }}>{user.body}</p>
                      <Link to={`/article/${user.id}`}  className='MyBtn'>Lire le suit</Link>

                    </li>
                ))}
            </ul>

        </div>


    )
}

export default ArticleList