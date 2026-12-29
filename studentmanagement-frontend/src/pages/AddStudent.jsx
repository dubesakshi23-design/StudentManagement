
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    UserPlus,
    User,
    Mail,
    BookOpen,
    Calendar,
    Phone,
    ArrowLeft
} from "lucide-react";

import { createStudent } from "../services/studentService";

function AddStudent() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        email: "",
        course: "",
        age: "",
        phone: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setStudent({
            ...student,
            [name]: value
        });

        setError("");
    };

    // Handle Form Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        try {

            setLoading(true);

            const studentData = {
                ...student,
                age: Number(student.age)
            };

            await createStudent(studentData);

            setSuccess("Student added successfully!");

            setTimeout(() => {
                navigate("/students");
            }, 1000);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to add student. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="max-w-3xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-center gap-3">

                <button
                    onClick={() => navigate("/students")}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                >
                    <ArrowLeft size={22} />
                </button>

                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Add Student
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Enter student details below
                    </p>
                </div>

            </div>

            {/* Form Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-8">

                <div className="flex items-center gap-3 mb-6">

                    <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
                        <UserPlus size={24} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-800">
                            Student Information
                        </h2>

                        <p className="text-sm text-gray-500">
                            All fields are required
                        </p>
                    </div>

                </div>

                {/* Success Message */}
                {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 mb-5 text-sm">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Student Name
                        </label>

                        <div className="relative">
                            <User
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                name="name"
                                value={student.name}
                                onChange={handleChange}
                                placeholder="Enter full name"
                                maxLength={100}
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                name="email"
                                value={student.email}
                                onChange={handleChange}
                                placeholder="example@gmail.com"
                                pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"
                                title="Please enter a valid email address (e.g. name@gmail.com)"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Course */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Course
                        </label>

                        <div className="relative">
                            <BookOpen
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                name="course"
                                value={student.course}
                                onChange={handleChange}
                                placeholder="e.g. MCA, BCA, BSc"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Age */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Age
                        </label>

                        <div className="relative">
                            <Calendar
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="number"
                                name="age"
                                value={student.age}
                                onChange={handleChange}
                                placeholder="Enter age"
                                min="1"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                        </label>

                        <div className="relative">
                            <Phone
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="tel"
                                name="phone"
                                value={student.phone}
                                onChange={(e) => {
                                    const value = e.target.value;

                                    if (/^[0-9]{0,10}$/.test(value)) {
                                        setStudent({
                                            ...student,
                                            phone: value
                                        });

                                        setError("");
                                    }
                                }}
                                placeholder="10 digit mobile number"
                                maxLength={10}
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Error Message - Below All Fields */}
                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => navigate("/students")}
                            className="px-5 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50"
                        >
                            <UserPlus size={18} />
                            {loading ? "Adding Student..." : "Add Student"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddStudent;
