import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (!user) navigate("/login");
        });
        return () => unsubscribe();
    }, []);

    return (
        <div className="min-h-screen flex bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-blue-600 text-white flex flex-col p-6">
                <h2 className="text-2xl font-bold mb-8">Clinic Admin</h2>
                <button onClick={() => navigate("/dashboard")} className="mb-4 hover:bg-blue-500 p-2 rounded">Dashboard</button>
                <button onClick={() => navigate("/patients")} className="mb-4 hover:bg-blue-500 p-2 rounded">Patient List</button>
                <button onClick={() => navigate("/add-patient")} className="mb-4 hover:bg-blue-500 p-2 rounded">Add Patient</button>
                <button onClick={() => auth.signOut().then(() => navigate("/login"))} className="mt-auto hover:bg-red-500 p-2 rounded">Logout</button>
            </div>

            {/* Main content */}
            <div className="flex-1 p-10">
                <section className="bg-gradient-to-r from-blue-400 to-indigo-600 text-white py-20 px-10 rounded-xl mb-6">
                    <h1 className="text-5xl font-bold mb-4">Welcome to Smart Clinic</h1>
                    <p className="text-lg mb-8">
                        Manage patients, appointments, prescriptions, and medical history effortlessly.
                    </p>
                </section>
            </div>
        </div>
    );
}