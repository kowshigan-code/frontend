
import { useState } from "react";

function Login() {

  const [logindata, setLogindata] = useState({
    email: "",
    password: "",
  });

  function handlechange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value,
    });
  }

  function handlesubmit(event) {
    event.preventDefault();

    console.log("Login Data:", logindata);
    alert("Login details submitted!");
  }

  return (
    <>
      <div className="flex flex-col justify-center items-center h-screen bg-gray-400">

        <div className="text-blue-950 font-bold text-3xl mb-2">
          Login
        </div>

        <form
          onSubmit={handlesubmit}
          className="flex flex-col gap-3 bg-white p-4 rounded-2xl w-fit items-center"
        >

          <label htmlFor="username" className="font-bold text-xl">
            User Name
          </label>

          <input
            type="email"
            required
            id="username"
            placeholder="Enter your email"
            name="email"
            value={logindata.email}
            onChange={handlechange}
            className="p-2 border border-gray-400 w-80 rounded-2xl mb-5"
          />

          <label htmlFor="password" className="font-bold text-xl">
            Password
          </label>

          <input
            type="password"
            required
            id="password"
            placeholder="Enter your password"
            name="password"
            value={logindata.password}
            onChange={handlechange}
            className="p-2 border border-gray-400 w-80 rounded-2xl"
          />

          <button
            type="submit"
            className="mt-10 bg-green-500 w-fit px-10 py-3 rounded-4xl"
          >
            Submit
          </button>

        </form>
      </div>
    </>
  );
}

export default Login;
