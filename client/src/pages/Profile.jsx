/**
 * User Profile Page
 * -----------------
 * Allows authenticated users to update their personal info, manage 
 * their listings, and manage their account status.
 */
import { useSelector } from "react-redux";
import { useRef, useState, useEffect } from "react";
// Firebase removed for local simplification
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  signOutUserStart,
} from "../redux/user/userSlice";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
export default function Profile() {
  const fileRef = useRef(null);
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [showListingsError, setShowListingsError] = useState(false);
  const [userListings, setUserListings] = useState([]);
  const dispatch = useDispatch();

  //RULES FOR FIRESTORE
  // firebase storage
  // allow read;
  // allow write: if
  // request.resource.size < 2 * 1024 * 1024 &&
  // request.resource.contentType.matches('image/.*')

  useEffect(() => {
    if (file) {
      handleFileUpload(file);
    }
  }, [file]);
  //Handle-Upload
  const handleFileUpload = (file) => {
    setFilePerc(50);
    setTimeout(() => {
      setFilePerc(100);
      setFormData({ ...formData, avatar: "https://i.pravatar.cc/150?img=" + Math.floor(Math.random() * 70) });
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  //Handle-Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updateUserFailure(data.message));
        return;
      }

      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };
  //Delete-User
  const handleDeleteUser = async () => {
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };
  //Sign-Out
  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch("/api/auth/signout");
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };
  //Show-Listings
  const handleShowListings = async () => {
    try {
      setShowListingsError(false);
      const res = await fetch(`/api/user/listings/${currentUser._id}`);
      const data = await res.json();
      if (data.success === false) {
        setShowListingsError(true);
        return;
      }

      setUserListings(data);
    } catch (error) {
      setShowListingsError(true);
    }
  };
  /* Handle Listing Delete */
  const handleListingDelete = async (listingId) => {
    try {
      const res = await fetch(`/api/listing/delete/${listingId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        console.log(data.message);
        return;
      }

      setUserListings((prev) =>
        prev.filter((listing) => listing._id !== listingId)
      );
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="p-3 max-w-lg mx-auto min-h-screen pb-10 mt-10">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mb-8">
        <h1 className="text-4xl font-bold text-center mb-6 text-slate-700">Your Profile</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            onChange={(e) => setFile(e.target.files[0])}
            type="file"
            ref={fileRef}
            hidden
            accept="image/*"
          />
          <div className="self-center flex flex-col items-center">
            <img
              onClick={() => fileRef.current.click()}
              src={formData.avatar || currentUser.avatar}
              alt="profile"
              className="rounded-full h-32 w-32 object-cover cursor-pointer border-4 border-slate-100 hover:border-slate-300 transition-all shadow-md"
            />
            <p className="text-sm mt-3 font-medium">
              {fileUploadError ? (
                <span className="text-red-600">
                  {"Upload failed. File must be < 2MB."}
                </span>
              ) : filePerc > 0 && filePerc < 100 ? (
                <span className="text-slate-600">{`Uploading ${filePerc}%`}</span>
              ) : filePerc === 100 ? (
                <span className="text-green-600">Image Uploaded Successfully!</span>
              ) : (
                ""
              )}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase px-1">Username</label>
            <input
              type="text"
              placeholder="Username"
              defaultValue={currentUser.username}
              id="username"
              className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase px-1">Email</label>
            <input
              type="email"
              placeholder="Email"
              id="email"
              defaultValue={currentUser.email}
              className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase px-1">Password</label>
            <input
              type="password"
              placeholder="Update password (optional)"
              onChange={handleChange}
              id="password"
              className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
            />
          </div>

          <button
            disabled={loading}
            className="bg-slate-600 text-white rounded-xl p-3 uppercase font-bold tracking-wide hover:shadow-lg hover:-translate-y-1 transition-all disabled:opacity-80 mt-2"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>

          <Link
            className="bg-green-600 text-white p-3 rounded-xl uppercase font-bold tracking-wide text-center hover:shadow-lg hover:-translate-y-1 transition-all mt-2"
            to={"/create-listing"}
          >
            + Create New Property Listing
          </Link>
        </form>

        <div className="flex justify-between mt-6 px-1">
          <span
            onClick={handleDeleteUser}
            className="text-red-600 cursor-pointer font-medium hover:underline"
          >
            Delete Account
          </span>
          <span
            onClick={handleSignOut}
            className="text-slate-500 cursor-pointer font-medium hover:text-slate-800 hover:underline"
          >
            Sign Out
          </span>
        </div>

        {error && <p className="text-red-600 mt-5 text-center font-medium">{error}</p>}
        {updateSuccess && <p className="text-green-600 mt-5 text-center font-medium">Profile updated successfully!</p>}
      </div>

      <button
        onClick={handleShowListings}
        className="w-full text-center text-slate-600 font-bold hover:underline mb-4"
      >
        Show My Listings
      </button>
      <p className="text-red-700 mt-2 text-center text-sm font-medium">
        {showListingsError ? "Error loading listings" : ""}
      </p>

      {userListings && userListings.length > 0 && (
        <div className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-4 text-slate-700 border-b pb-2">
            Manage Properties
          </h2>
          {userListings.map((listing) => (
            <div
              key={listing._id}
              className="border border-gray-200 rounded-xl p-3 flex justify-between items-center gap-4 hover:shadow-md transition bg-gray-50"
            >
              <Link to={`/listing/${listing._id}`}>
                <img
                  src={listing.imageUrls[0]}
                  alt="listing cover"
                  className="h-16 w-20 object-cover rounded-lg shadow-sm"
                />
              </Link>
              <Link
                className="text-slate-700 font-semibold hover:underline truncate flex-1 text-sm sm:text-base"
                to={`/listing/${listing._id}`}
              >
                <p>{listing.name}</p>
              </Link>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-center uppercase text-xs font-bold">
                <button
                  onClick={() => handleListingDelete(listing._id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
                <Link to={`/update-listing/${listing._id}`}>
                  <button className="text-slate-600 hover:underline">Edit</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
