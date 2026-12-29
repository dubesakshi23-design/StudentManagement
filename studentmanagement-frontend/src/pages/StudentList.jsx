
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Search,
    Plus,
    Pencil,
    Trash2,
    Users,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Filter,
    X,
    Eye
} from "lucide-react";

import {
    getAllStudents,
    deleteStudent
} from "../services/studentService";

function StudentList() {

    const [students, setStudents] = useState([]);

    // Search and Filters
    const [search, setSearch] = useState("");
    const [course, setCourse] = useState("");
    const [minAge, setMinAge] = useState("");
    const [maxAge, setMaxAge] = useState("");

    // Sorting
    const [sortBy, setSortBy] = useState("id");
    const [direction, setDirection] = useState("asc");

    // Pagination
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(5);
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // UI States
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);

    // Delete Modal States
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const navigate = useNavigate();

    // Fetch Students from Backend
    useEffect(() => {

        let active = true;

        const fetchStudents = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await getAllStudents({
                    page,
                    size,
                    search: search.trim() || undefined,
                    course: course.trim() || undefined,
                    minAge: minAge !== "" ? Number(minAge) : undefined,
                    maxAge: maxAge !== "" ? Number(maxAge) : undefined,
                    sortBy,
                    direction
                });

                if (!active) return;

                const data = response.data;

                setStudents(data.content || []);
                setTotalElements(data.totalElements || 0);
                setTotalPages(data.totalPages || 0);

            } catch (err) {

                if (!active) return;

                setError(
                    err.response?.data?.message ||
                    "Unable to load students"
                );

                setStudents([]);
                setTotalElements(0);
                setTotalPages(0);

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        // Debounce Search
        const timer = setTimeout(() => {
            fetchStudents();
        }, 400);

        return () => {
            active = false;
            clearTimeout(timer);
        };

    }, [
        search,
        course,
        minAge,
        maxAge,
        page,
        size,
        sortBy,
        direction,
        refresh
    ]);

    // Open Delete Confirmation Modal
    const handleDelete = (id, name) => {

        setDeleteError("");
        setDeleteTarget({ id, name });
    };

    // Close Delete Modal
    const closeDeleteModal = () => {

        if (deleting) return;

        setDeleteTarget(null);
        setDeleteError("");
    };

    // Confirm Delete
    const confirmDelete = async () => {

        if (!deleteTarget || deleting) return;

        try {

            setDeleting(true);
            setDeleteError("");

            await deleteStudent(deleteTarget.id);

            setDeleteTarget(null);

            // If last record on current page was deleted
            if (students.length === 1 && page > 0) {

                setPage(prev => prev - 1);

            } else {

                setRefresh(prev => prev + 1);
            }

        } catch (err) {

            setDeleteError(
                err.response?.data?.message ||
                "Unable to delete student. Please try again."
            );

        } finally {

            setDeleting(false);
        }
    };

    // Reset Filters
    const handleReset = () => {

        setSearch("");
        setCourse("");
        setMinAge("");
        setMaxAge("");
        setSortBy("id");
        setDirection("asc");
        setSize(5);
        setPage(0);
    };

    // Change Sorting
    const handleSortChange = (value) => {

        setSortBy(value);
        setPage(0);
    };

    const handleDirectionChange = (value) => {

        setDirection(value);
        setPage(0);
    };

    return (

        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Students
                    </h1>

                    <p className="text-gray-500 mt-1 text-sm">
                        Manage all registered students
                    </p>
                </div>

                <button
                    onClick={() => navigate("/add-student")}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-medium transition"
                >
                    <Plus size={20} />
                    Add Student
                </button>

            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm space-y-4">

                <div className="flex items-center gap-2 text-gray-700 font-semibold">
                    <Filter size={19} />
                    Search and Filters
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {/* Search */}
                    <div className="relative">

                        <Search
                            size={19}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search name, email or course..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(0);
                            }}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                    </div>

                    {/* Course Filter */}
                    <input
                        type="text"
                        placeholder="Filter by course (e.g. MCA)"
                        value={course}
                        onChange={(e) => {
                            setCourse(e.target.value);
                            setPage(0);
                        }}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {/* Minimum Age */}
                    <input
                        type="number"
                        min="1"
                        placeholder="Minimum age"
                        value={minAge}
                        onChange={(e) => {
                            setMinAge(e.target.value);
                            setPage(0);
                        }}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {/* Maximum Age */}
                    <input
                        type="number"
                        min="1"
                        placeholder="Maximum age"
                        value={maxAge}
                        onChange={(e) => {
                            setMaxAge(e.target.value);
                            setPage(0);
                        }}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {/* Sort By */}
                    <select
                        value={sortBy}
                        onChange={(e) => handleSortChange(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    >
                        <option value="id">Sort by ID</option>
                        <option value="name">Sort by Name</option>
                        <option value="email">Sort by Email</option>
                        <option value="course">Sort by Course</option>
                        <option value="age">Sort by Age</option>
                    </select>

                    {/* Sort Direction */}
                    <select
                        value={direction}
                        onChange={(e) => handleDirectionChange(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    >
                        <option value="asc">Ascending (A-Z)</option>
                        <option value="desc">Descending (Z-A)</option>
                    </select>

                </div>

                {/* Reset Filters */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <p className="text-sm text-gray-500">
                        Total Students:{" "}
                        <strong className="text-gray-800">
                            {totalElements}
                        </strong>
                    </p>

                    <div className="flex gap-2">

                        <button
                            onClick={handleReset}
                            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium"
                        >
                            <X size={16} />
                            Reset
                        </button>

                        <button
                            onClick={() => setRefresh(prev => prev + 1)}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-sm font-medium disabled:opacity-50"
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>

                    </div>

                </div>

            </div>

            {/* Student Data */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

                {loading ? (

                    <div className="text-center py-12 text-gray-500">
                        <RefreshCw size={25} className="animate-spin mx-auto mb-3 text-indigo-500" />
                        Loading students...
                    </div>

                ) : error ? (

                    <div className="text-center py-12 px-4">

                        <p className="text-red-500 mb-4">
                            {error}
                        </p>

                        <button
                            onClick={() => setRefresh(prev => prev + 1)}
                            className="text-indigo-600 font-medium hover:underline"
                        >
                            Try Again
                        </button>

                    </div>

                ) : students.length === 0 ? (

                    <div className="text-center py-12 px-4">

                        <Users size={40} className="mx-auto text-gray-300 mb-3" />

                        <h3 className="font-semibold text-gray-700">
                            No students found
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                            Try changing your search or filters.
                        </p>

                    </div>

                ) : (

                    <>
                        {/* Desktop and Tablet Table */}
                        <div className="hidden md:block overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50 text-gray-600 text-sm">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Student</th>
                                        <th className="px-6 py-4 font-semibold">Course</th>
                                        <th className="px-6 py-4 font-semibold">Age</th>
                                        <th className="px-6 py-4 font-semibold">Phone</th>
                                        <th className="px-6 py-4 font-semibold text-center">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {students.map((student) => (

                                        <tr key={student.id} className="hover:bg-gray-50 transition">

                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-800">
                                                    {student.name}
                                                </p>

                                                <p className="text-sm text-gray-500 break-all">
                                                    {student.email}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-medium">
                                                    {student.course}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {student.age}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {student.phone}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-center gap-2">

                                                    <button
                                                        onClick={() => navigate(`/edit-student/${student.id}`)}
                                                        title="Edit student"
                                                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                                    >
                                                        <Pencil size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => navigate(`/student-details/${student.id}`)}
                                                        title="View Student"
                                                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                                    >
                                                        <Eye size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(student.id, student.name)}
                                                        title="Delete student"
                                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden divide-y divide-gray-100">

                            {students.map((student) => (

                                <div key={student.id} className="p-4 space-y-3">

                                    <div className="flex items-center gap-3">

                                        <div className="w-11 h-11 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-semibold">
                                            {student.name?.charAt(0)?.toUpperCase()}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-semibold text-gray-800 truncate">
                                                {student.name}
                                            </h3>

                                            <p className="text-sm text-gray-500 break-all">
                                                {student.email}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="grid grid-cols-2 gap-3 text-sm">

                                        <div>
                                            <p className="text-gray-400">Course</p>
                                            <p className="font-medium text-gray-700 break-words">
                                                {student.course}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-gray-400">Age</p>
                                            <p className="font-medium text-gray-700">
                                                {student.age}
                                            </p>
                                        </div>

                                        <div className="col-span-2">
                                            <p className="text-gray-400">Phone</p>
                                            <p className="font-medium text-gray-700">
                                                {student.phone}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex justify-end gap-2 pt-2">

                                        <button
                                            onClick={() => navigate(`/edit-student/${student.id}`)}
                                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-medium"
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(student.id, student.name)}
                                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 text-red-500 text-sm font-medium"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>
                    </>

                )}

                {/* Pagination */}
                {!loading && !error && totalElements > 0 && (

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 border-t border-gray-100">

                        <div className="flex flex-col sm:flex-row items-center gap-3 text-sm text-gray-500">

                            <span>
                                Showing{" "}
                                {page * size + 1} -{" "}
                                {page * size + students.length} of{" "}
                                {totalElements}
                            </span>

                            <select
                                value={size}
                                onChange={(e) => {
                                    setSize(Number(e.target.value));
                                    setPage(0);
                                }}
                                className="border border-gray-200 rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value={5}>5 per page</option>
                                <option value={10}>10 per page</option>
                                <option value={20}>20 per page</option>
                                <option value={50}>50 per page</option>
                            </select>

                        </div>

                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => setPage(prev => prev - 1)}
                                disabled={page === 0}
                                className="flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={17} />
                                Previous
                            </button>

                            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                                Page {page + 1} of {totalPages}
                            </span>

                            <button
                                onClick={() => setPage(prev => prev + 1)}
                                disabled={page >= totalPages - 1}
                                className="flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Next
                                <ChevronRight size={17} />
                            </button>

                        </div>

                    </div>

                )}

            </div>

            {/* Delete Confirmation Modal */}
            {deleteTarget && (

                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
                    onClick={closeDeleteModal}
                >

                    <div
                        className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                    >

                        {/* Icon and Close */}
                        <div className="flex items-center justify-between mb-5">

                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 text-red-600">
                                <Trash2 size={24} />
                            </div>

                            <button
                                onClick={closeDeleteModal}
                                disabled={deleting}
                                className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg disabled:opacity-50"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Modal Content */}
                        <h2
                            id="delete-modal-title"
                            className="text-xl font-bold text-gray-800"
                        >
                            Delete Student?
                        </h2>

                        <p className="text-gray-500 text-sm mt-2 leading-6">
                            Are you sure you want to delete{" "}
                            <strong className="text-gray-800">
                                {deleteTarget.name}
                            </strong>
                            ? This action cannot be undone.
                        </p>

                        {/* Error Message */}
                        {deleteError && (
                            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                                {deleteError}
                            </div>
                        )}

                        {/* Modal Buttons */}
                        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-7">

                            <button
                                onClick={closeDeleteModal}
                                disabled={deleting}
                                className="px-5 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={confirmDelete}
                                disabled={deleting}
                                className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium disabled:opacity-50"
                            >
                                <Trash2 size={17} />

                                {deleting ? "Deleting..." : "Delete Student"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default StudentList;
