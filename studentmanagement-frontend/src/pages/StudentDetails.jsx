
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    UserRound,
    Mail,
    BookOpen,
    CalendarDays,
    Phone,
    Hash,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import { getStudentById } from "../services/studentService";

function StudentDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getStudentById(id);
                setStudent(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to fetch student details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStudent();
    }, [id]);

    const details = [
        { label: "Student ID", value: student?.id, icon: Hash },
        { label: "Full Name", value: student?.name, icon: UserRound },
        { label: "Email Address", value: student?.email, icon: Mail },
        { label: "Course", value: student?.course, icon: BookOpen },
        { label: "Age", value: student?.age, icon: CalendarDays },
        { label: "Phone Number", value: student?.phone, icon: Phone }
    ];

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <LoaderCircle className="animate-spin text-blue-600" size={35} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle size={22} />
                    <p>{error}</p>
                </div>

                <button
                    onClick={() => navigate("/students")}
                    className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Back to Students
                </button>
            </div>
        );
    }

    if (!student) return null;

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Student Details
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        View complete student information.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/students")}
                    className="flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                    <ArrowLeft size={18} />
                    Back to Students
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="bg-slate-900 p-6 text-white sm:p-8">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                            <UserRound size={32} />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold">
                                {student.name}
                            </h2>
                            <p className="mt-1 text-sm text-slate-300">
                                Student ID: #{student.id}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-8">
                    {details.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="flex min-w-0 items-start gap-4 rounded-xl border border-slate-200 p-4"
                            >
                                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                                    <Icon size={21} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm text-slate-500">
                                        {item.label}
                                    </p>
                                    <p className="mt-1 break-words font-semibold text-slate-800">
                                        {item.value ?? "-"}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex justify-end border-t border-slate-200 p-5">
                    <button
                        onClick={() => navigate(`/edit-student/${student.id}`)}
                        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Edit Student
                    </button>
                </div>

            </div>
        </div>
    );
}

export default StudentDetails;
