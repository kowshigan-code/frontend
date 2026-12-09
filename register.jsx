import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { registerschema } from "./registerschema";

function Register() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit = (data) => {
        console.log(data);
        alert("Registration successful");
        navigate("/login");
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-400">

            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-10 rounded-2xl flex flex-col gap-2">

                <input type="text" placeholder="Enter name" {...register("name")} />
                <p>{errors.name?.message}</p>

                <input type="email" placeholder="Enter email" {...register("email")} />
                <p>{errors.email?.message}</p>

                <input type="password" placeholder="Enter password" {...register("password")} />
                <p>{errors.password?.message}</p>

                <input type="number" placeholder="Enter age" {...register("age", { valueAsNumber: true })} />
                <p>{errors.age?.message}</p>

                <button type="submit" className="bg-blue-500 text-white p-2 rounded-xl">
                    Submit
                </button>

            </form>

        </div>
    );
}

export default Register;