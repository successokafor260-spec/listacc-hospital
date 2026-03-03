

const Newblog = () => {

    const newblog = [{
        id: 1,
        title: "Technical Design",

    }];
    return (
        <div className=" min-h-screen flex items-center justify-center bg-gray-100 p-4">
            {newblog.map(post => (
                <div key={post.id} className="w-full max-w-xl bg-white p-6 rounded-xl shadow">
                    <h2 className="text-gray-800 font-bold text-center mb-4">{post.title}</h2>
                    <textarea className="w-full h-40 p-3 border border-gray-400  rounded-lg outline-none focus:border-blue-500 transition " ></textarea>
                </div>
            ))}

        </div>
    );
}

export default Newblog;