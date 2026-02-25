/**
 * Sign In Page
 * ------------
 * Handles user authentication. Dispatches Redux actions to manage 
 * global auth state and navigates to either home or admin dashboard.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    signInStart,
    signInSuccess,
    signInFailure,
} from "../../redux/user/userSlice";

export default function SignIn() {
    const [formData, setFormData] = useState({});
    const { loading, error } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            dispatch(signInStart());
            const res = await fetch("/api/auth/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            console.log(data);
            if (data.success === false) {
                dispatch(signInFailure(data.message));
                return;
            }
            dispatch(signInSuccess(data));
            if (data.isAdmin) {
                navigate("/admin");
            } else {
                navigate("/");
            }
        } catch (error) {
            dispatch(signInFailure(error.message));
        }
    };
    return (
        <div className="p-3 max-w-lg mx-auto min-h-screen flex flex-col justify-center mt-[-100px]">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <h1 className="text-4xl text-center font-bold my-7 text-slate-700">Welcome Back</h1>
                <p className="text-center text-gray-500 mb-8 mt-[-15px]">Sign in to manage your properties.</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
                        id="email"
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
                        id="password"
                        onChange={handleChange}
                    />

                    <button
                        disabled={loading}
                        className="bg-slate-600 shadow-md text-white p-3 rounded-xl uppercase font-bold tracking-wide hover:bg-slate-700 hover:shadow-lg transition-all disabled:opacity-80 mt-2"
                    >
                        {loading ? "Loading..." : "Sign In"}
                    </button>
                </form>
                <div className="flex gap-2 justify-center mt-6">
                    <p className="text-gray-600">Don't have an account?</p>
                    <Link to={"/sign-up"}>
                        <span className="text-slate-600 font-bold hover:underline">Sign up here</span>
                    </Link>
                </div>
                {error && <p className="text-red-500 text-center font-medium mt-5">{error}</p>}
            </div>
        </div>
    );
}
