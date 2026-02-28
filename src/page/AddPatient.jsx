import { useState } from "react";
import { auth, db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function AddPatient() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [contact, setContact] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleAdd = async () => {
        if (!name || !age || !gender || !contact) return alert("Fill all fields!");

        try {
            setLoading(true);
            await addDoc(collection(db, "patients"), {
                name,
                age,
                gender,
                contact,
                createdBy: auth.currentUser.uid,
                createdAt: serverTimestamp()
            });
            setLoading(false);
            alert("Patient added ✅");
            navigate("/patients"); // redirect to patient list
        } catch (err) {
            setLoading(false);
            alert(err.message);
        }
    };

    return (
        <div className="p-10 min-h-screen bg-gray-100 flex justify-center items-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Patient</h2>
                <div className="flex flex-col gap-4">
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                    <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                    <select value={gender} onChange={(e) => setGender(e.target.value)} className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <input type="text" placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                    {/* ✅ Correct button call */}
                    <button onClick={handleAdd} className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                        {loading ? "Adding..." : "Add Patient"}
                    </button>
                </div>
            </div>
        </div>
    );
}