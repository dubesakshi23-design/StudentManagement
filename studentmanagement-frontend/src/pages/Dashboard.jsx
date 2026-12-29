
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Users,
    BookOpen,
    GraduationCap,
    UserRound,
    ArrowUpRight,
    Eye,
    RefreshCw,
    BarChart3
} from "lucide-react";

import { getAllStudents } from "../services/studentService";

function Dashboard() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [totalStudents, setTotalStudents] = useState(0);
    const [totalCourses, setTotalCourses] = useState(0);
    const [averageAge, setAverageAge] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch students from backend
    const fetchStudents = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await getAllStudents({
                page: 0,
                size: 100,
                sortBy: "id",
                direction: "desc"
            });

            const data = response.data;

            let allStudents = data.content || [];

            // Fetch remaining pages
            if (data.totalPages > 1) {

                const remainingRequests = [];

                for (let i = 1; i < data.totalPages; i++) {

                    remainingRequests.push(
                        getAllStudents({
                            page: i,
                            size: 100,
                            sortBy: "id",
                            direction: "desc"
                        })
                    );
                }

                const remainingResponses = await Promise.all(
                    remainingRequests
                );

                remainingResponses.forEach((res) => {
                    allStudents = [
                        ...allStudents,
                        ...(res.data.content || [])
                    ];
                });
            }

            setStudents(allStudents);
            setTotalStudents(data.totalElements || 0);

            // Calculate unique courses
            const uniqueCourses = new Set(
                allStudents.map(student => student.course)
            );

            setTotalCourses(uniqueCourses.size);

            // Calculate average age
            const totalAge = allStudents.reduce(
                (sum, student) => sum + Number(student.age || 0),
                0
            );

            setAverageAge(
                allStudents.length
                    ? Math.round(totalAge / allStudents.length)
                    : 0
            );

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to fetch student records"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Course-wise student distribution
    const courseCounts = students.reduce((acc, student) => {

        const course = student.course || "Other";

        acc[course] = (acc[course] || 0) + 1;

        return acc;

    }, {});

    const courseData = Object.entries(courseCounts)
        .sort((a, b) => b[1] - a[1]);

    const maxCourseCount = Math.max(
        ...courseData.map(item => item[1]),
        1
    );

    const latestStudent = students[0];

    // Dashboard statistics
    const stats = [
        {
            title: "Total Students",
            value: totalStudents,
            icon: Users,
            color: "bg-indigo-100 text-indigo-600",
            description: "Registered students"
        },
        {
            title: "Total Courses",
            value: totalCourses,
            icon: BookOpen,
            color: "bg-emerald-100 text-emerald-600",
            description: "Available courses"
        },
        {
            title: "Latest Student",
            value: latestStudent?.name || "-",
            icon: UserRound,
            color: "bg-amber-100 text-amber-600",
            description: "Recently registered",
            isName: true
        },
        {
            title: "Average Age",
            value: averageAge ? `${averageAge} Years` : "0 Years",
            icon: GraduationCap,
            color: "bg-purple-100 text-purple-600",
            description: "Average student age"
        }
    ];

    return (

        <div className="space-y-6">

            {/* Welcome Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1 text-sm sm:text-base">
                        Welcome back! Here's your student overview.
                    </p>
                </div>

                <button
                    onClick={fetchStudents}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>

            </div>

            {/* Error Message */}
            {error && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    <p>{error}</p>

                    <button
                        onClick={fetchStudents}
                        className="font-semibold hover:underline"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {stats.map((item) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={item.title}
                            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition"
                        >

                            <div className="flex items-center justify-between gap-3">

                                <div className="min-w-0">
                                    <p className="text-sm text-gray-500 font-medium">
                                        {item.title}
                                    </p>

                                    <h2 className={`font-bold text-gray-800 mt-3 truncate ${
                                        item.isName
                                            ? "text-xl"
                                            : "text-3xl"
                                    }`}>
                                        {loading ? "..." : item.value}
                                    </h2>

                                    <p className="text-xs text-gray-400 mt-2">
                                        {item.description}
                                    </p>
                                </div>

                                <div className={`shrink-0 p-3 rounded-xl ${item.color}`}>
                                    <Icon size={25} />
                                </div>

                            </div>

                        </div>

                    );
                })}

            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* Course Distribution */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">

                    <div className="flex items-center gap-3 p-5 border-b border-gray-100">

                        <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                            <BarChart3 size={21} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Course Distribution
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Students enrolled in each course
                            </p>
                        </div>

                    </div>

                    <div className="p-5 space-y-5">

                        {loading ? (

                            <p className="text-center text-gray-500 py-8">
                                Loading course data...
                            </p>

                        ) : error ? (

                            <p className="text-center text-gray-500 py-8">
                                Course data unavailable.
                            </p>

                        ) : courseData.length === 0 ? (

                            <p className="text-center text-gray-500 py-8">
                                No course data available.
                            </p>

                        ) : (

                            courseData.map(([course, count]) => (

                                <div key={course}>

                                    <div className="flex items-center justify-between mb-2 gap-3">

                                        <span className="text-sm font-medium text-gray-700 truncate">
                                            {course}
                                        </span>

                                        <span className="text-sm font-semibold text-gray-600">
                                            {count} {count === 1 ? "Student" : "Students"}
                                        </span>

                                    </div>

                                    <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">

                                        <div
                                            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                                            style={{
                                                width: `${(count / maxCourseCount) * 100}%`
                                            }}
                                        />

                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                </div>

                {/* Recent Students */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">

                    <div className="flex items-center justify-between gap-3 p-5 border-b border-gray-100">

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Recent Students
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Latest registered students
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/students")}
                            className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 whitespace-nowrap"
                        >
                            View All
                            <ArrowUpRight size={17} />
                        </button>

                    </div>

                    <div className="p-5">

                        {loading ? (

                            <p className="text-center text-gray-500 py-8">
                                Loading students...
                            </p>

                        ) : error ? (

                            <p className="text-center text-gray-500 py-8">
                                Student data unavailable.
                            </p>

                        ) : students.length === 0 ? (

                            <p className="text-center text-gray-500 py-8">
                                No students found. Add your first student!
                            </p>

                        ) : (

                            <div className="space-y-3">

                                {students.slice(0, 5).map((student) => (

                                    <div
                                        key={student.id}
                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                                    >

                                        <div className="w-10 h-10 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-semibold">
                                            {student.name?.charAt(0)?.toUpperCase()}
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <h3 className="font-medium text-gray-800 truncate">
                                                {student.name}
                                            </h3>

                                            <p className="text-sm text-gray-500 truncate">
                                                {student.email}
                                            </p>

                                        </div>

                                        <span className="hidden sm:inline-block text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                                            {student.course}
                                        </span>

                                        <button
                                            onClick={() => navigate(`/student-details/${student.id}`)}
                                            title="View Student"
                                            className="shrink-0 p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                        >
                                            <Eye size={18} />
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
