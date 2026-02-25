/**
 * Admin Dashboard
 * ---------------
 * Exclusive interface for administrative users to oversee and manage 
 * all users and property listings throughout the entire platform.
 */
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminDashboard() {
    const { currentUser } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [listings, setListings] = useState([]);

    useEffect(() => {
        if (!currentUser || !currentUser.isAdmin) {
            navigate('/');
            return;
        }

        // Fetch users
        const fetchUsers = async () => {
            try {
                const res = await fetch('/api/user/all');
                const data = await res.json();
                if (data.success === false) return;
                setUsers(data);
            } catch (error) {
                console.log(error);
            }
        };

        // Fetch listings
        const fetchListings = async () => {
            try {
                const res = await fetch('/api/listing/get?limit=100');
                const data = await res.json();
                setListings(data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchUsers();
        fetchListings();
    }, [currentUser, navigate]);

    const handleDeleteUser = async (userId) => {
        if (userId === currentUser._id) {
            alert("You cannot delete your own admin account.");
            return;
        }
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            const res = await fetch(`/api/user/delete/${userId}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success === false) {
                console.log(data.message);
                return;
            }
            setUsers(users.filter((user) => user._id !== userId));
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteListing = async (listingId) => {
        if (!window.confirm("Are you sure you want to delete this listing?")) return;
        try {
            const res = await fetch(`/api/listing/delete/${listingId}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success === false) {
                console.log(data.message);
                return;
            }
            setListings(listings.filter((listing) => listing._id !== listingId));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-3 max-w-6xl mx-auto min-h-screen">
            <h1 className="text-4xl font-bold my-7 text-center text-slate-700">Admin Dashboard</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* USERS LIST */}
                <div className="flex-1 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                    <h2 className="text-2xl font-bold mb-4 text-slate-700 border-b pb-2">All Users ({users.length})</h2>
                    <div className="flex flex-col gap-4">
                        {users.length > 0 ? users.map((user) => (
                            <div key={user._id} className="border rounded-lg p-3 flex justify-between items-center transition hover:shadow-md">
                                <div className="flex items-center gap-4">
                                    <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover border" />
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-slate-700">{user.username} {user.isAdmin && <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full ml-2">Admin</span>}</span>
                                        <span className="text-sm text-slate-500">{user.email}</span>
                                    </div>
                                </div>
                                {!user.isAdmin && (
                                    <button onClick={() => handleDeleteUser(user._id)} className="text-red-500 hover:text-red-700 font-bold uppercase text-sm">Delete</button>
                                )}
                            </div>
                        )) : <p>Loading users...</p>}
                    </div>
                </div>

                {/* LISTINGS LIST */}
                <div className="flex-1 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                    <div className="flex justify-between items-center border-b pb-2 mb-4">
                        <h2 className="text-2xl font-bold text-slate-700">All Properties ({listings.length})</h2>
                        <Link to="/create-listing" className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 shadow-md transition-all">
                            + Add Property
                        </Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        {listings.length > 0 ? listings.map((listing) => (
                            <div key={listing._id} className="border rounded-lg p-3 flex justify-between items-center transition hover:shadow-md relative group">
                                <div className="flex items-center gap-4">
                                    <Link to={`/listing/${listing._id}`}>
                                        <img src={listing.imageUrls[0]} alt="listing" className="w-16 h-12 rounded object-cover border" />
                                    </Link>
                                    <div className="flex flex-col">
                                        <Link to={`/listing/${listing._id}`} className="font-semibold text-slate-700 hover:underline truncate w-40 sm:w-48">{listing.name}</Link>
                                        <span className="text-sm text-slate-500">{listing.type === 'rent' ? 'For Rent' : 'For Sale'}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity absolute right-4">
                                    <Link to={`/update-listing/${listing._id}`} className="text-slate-600 hover:text-slate-800 uppercase bg-white px-2 py-1 rounded shadow-sm border border-slate-200">Edit</Link>
                                    <button onClick={() => handleDeleteListing(listing._id)} className="text-red-500 hover:text-red-700 uppercase bg-white px-2 py-1 rounded shadow-sm border border-red-100 mt-1">Delete</button>
                                </div>
                            </div>
                        )) : <p>Loading properties...</p>}
                    </div>
                </div>

            </div>
        </div>
    );
}
