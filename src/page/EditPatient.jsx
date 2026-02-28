import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPatient() {
    const { id } = useParams();
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [contact, setContact] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // 🔹 Fetch patient data
    useEffect(() => {
        const fetchPatient = async () => {
            const docRef = doc(db, "patients", id);
            const snapshot = await getDoc(docRef);
            if (snapshot.exists()) {
                const data = snapshot.data();
                setName(data.name);
                setAge(data.age);
                setGender(data.gender);
                setContact(data.contact);
            } else {
                alert("Patient not found!");
                navigate("/patients");
            }
        };
        fetchPatient();
    }, [id]);

    // 🔹 Update patient
    const handleUpdate = async () => {
        if (!name || !age || !gender || !contact) return alert("Fill all fields!");
        try {
            setLoading(true);
            const docRef = doc(db, "patients", id);
            await updateDoc(docRef, { name, age, gender, contact });
            setLoading(false);
            alert("Patient updated ✅");
            navigate("/patients"); // redirect to list
        } catch (err) {
            setLoading(false);
            alert(err.message);
        }
    };

    return (
        <div className="p-10 min-h-screen bg-gray-100 flex justify-center items-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Patient</h2>
                <div className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Contact"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="border rounded px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    />

                    {/* 🔹 Correct button call */}
                    <button
                        onClick={handleUpdate}
                        className="mt-2 bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition"
                    >
                        {loading ? "Updating..." : "Update Patient"}
                    </button>
                </div>
            </div>
        </div>
    );
}