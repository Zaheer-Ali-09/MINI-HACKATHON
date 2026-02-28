import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function PatientList() {
    const [patients, setPatients] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatients = async () => {
            const q = query(collection(db, "patients"), orderBy("createdAt", "desc"));
            const snapshot = await getDocs(q);
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setPatients(data);
        };
        fetchPatients();
    }, []);

    return (
        <div className="p-10 min-h-screen bg-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Patient List</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {patients.map(p => (
                    <div key={p.id} className="bg-white p-4 rounded shadow">
                        <h3 className="font-bold text-lg">{p.name}</h3>
                        <p>Age: {p.age}</p>
                        <p>Gender: {p.gender}</p>
                        <p>Contact: {p.contact}</p>
                        <button onClick={() => navigate(`/edit-patient/${p.id}`)} className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                            Edit
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}