const Login = () => {
    return (<div className="min-h-screen flex items-center justify-center bg-gray-100">

        <form className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm space-y-6">

            <h2 className="text-2xl font-bold text-center text-gray-800">
                Login
            </h2>


            <div className="flex flex-col">
                <label className="text-gray-600 mb-1">Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            <div className="flex flex-col">
                <label className="text-gray-600 mb-1">Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            <button
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
                Submit
            </button>

        </form>

    </div>);
}

export default Login;