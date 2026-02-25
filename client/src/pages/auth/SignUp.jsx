/**
 * Sign Up Page
 * ------------
 * Handles new user registration. Includes client-side validation 
 * for required fields, email format, and password length.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
    const [formData, setFormData] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Client-side validation
        if (!formData.username || !formData.email || !formData.password) {
            setError("Please fill in all fields.");
            return;
        }

        // Simple email regex validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        try {
            setLoading(true);
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            console.log(data);
            if (data.success === false) {
                setLoading(false);
                setError(data.message);
                return;
            }
            setLoading(false);
            setError(null);
            navigate("/sign-in");
        } catch (error) {
            setLoading(false);
            setError(error.message);
        }
    };
    return (
        <div className="p-3 max-w-lg mx-auto min-h-screen flex flex-col justify-center mt-[-100px]">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <h1 className="text-4xl text-center font-bold my-7 text-slate-700">Create Account</h1>
                <p className="text-center text-gray-500 mb-8 mt-[-15px]">Join us to start listing and managing properties.</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Username"
                        className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
                        id="username"
                        onChange={handleChange}
                    />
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
                        {loading ? "Creating..." : "Sign Up"}
                    </button>
                </form>
                <div className="flex gap-2 justify-center mt-6">
                    <p className="text-gray-600">Already have an account?</p>
                    <Link to={"/sign-in"}>
                        <span className="text-slate-600 font-bold hover:underline">Sign in</span>
                    </Link>
                </div>
                {error && <p className="text-red-500 text-center font-medium mt-5">{error}</p>}
            </div>
        </div>
    );
}
