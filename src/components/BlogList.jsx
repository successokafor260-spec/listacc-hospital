import { useNavigate } from "react-router-dom";



const BlogList = ({ posts }) => {
    const navigate = useNavigate()
    const navigateToDetails = (id) => {
        navigate(`post/${id}`)
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
                <div
                    className="blog-preview bg-white p-5 mb-4 rounded-xl border border-gray-200 hover:shadow-md transition"
                    key={post.id}
                >
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                        {post.title}
                    </h2>

                    <p className="text-sm md:text-base text-gray-600 leading-relaxed line-clamp-3">
                        {post.body}
                        <button onClick={navigateToDetails(post.id)}>read more..</button>
                    </p>

                    <small className="block mt-3 text-xs text-gray-500">
                        Written by: {post.author}
                    </small>
                </div>

            ))}
        </div>
    );
};

export default BlogList;
