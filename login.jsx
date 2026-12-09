import { useState } from "react";

function Login() {

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    function handlesubmit(e) {
        e.preventDefault();

        console.log(logindata);
        alert("Login successful");
    }

    return (
        <div className="flex flex-col justify-center items-center h-screen bg-gray-400">

            <h1 className="text-3xl font-bold text-blue-950 mb-2">
                Login
            </h1>

            <form onSubmit={handlesubmit} className="flex flex-col gap-3 bg-white p-6 rounded-2xl">

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={logindata.email}
                    onChange={handlechange}
                    required
                    className="border p-2 rounded-xl"
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={logindata.password}
                    onChange={handlechange}
                    required
                    className="border p-2 rounded-xl"
                />

                <button type="submit" className="bg-green-500 text-white p-2 rounded-xl mt-3">
                    Submit
                </button>

            </form>

        </div>
    );
}

export default Login;