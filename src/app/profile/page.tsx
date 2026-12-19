"use client";
import axios from "axios";
// To redirect to other page we use link
import Link from "next/link";
import toast from "react-hot-toast";
// Once user is logout user should be pushed to login page. For this use router
import { useRouter } from "next/navigation";
// using router and link we can redirect current page to other page.

export default function ProfilePage() {
  const router = useRouter();

  //Since this is server component first import use client
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile page</p>
      <hr />
      <button
        onClick={logout}
        className="bg-blue-500 mt-4 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Logout
      </button>
    </div>
  );
}
