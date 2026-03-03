import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import baseUrl from "../common/baseUrl";

const PostDetails = () => {
    const { id } = useParams()
    const [post, setpost] = useState(null)
    useEffect(async () => {
        const response = await fetch(`${baseUrl}/posts/${id}`).then(data => data.json)
        console.log(response)
        setpost
    }, [])

    return (<div>
        <h1>Post Details.</h1>

        {post ? (
            <div>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
            </div>
        ) : <p>failed to fetch</p>}

    </div>
    )
}

export default PostDetails;