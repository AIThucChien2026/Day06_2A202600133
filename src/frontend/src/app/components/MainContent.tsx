import { useState } from "react";
import { Search, ChevronDown, BookOpen } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Course {
  id: number;
  title: string;
  color: string;
  category: string;
}

const courses: Course[] = [
  { id: 1, title: "THCS - Đề kiểm tra thử - Khối 6", color: "#00838f", category: "THCS" },
  { id: 2, title: "THCS - Đề kiểm tra thử - Khối 7", color: "#2e7d32", category: "THCS" },
  { id: 3, title: "THCS - Đề kiểm tra thử - Khối 8", color: "#c62828", category: "THCS" },
  { id: 4, title: "THCS - Đề kiểm tra thử - Khối 9", color: "#00695c", category: "THCS" },
  { id: 5, title: "THPT - Đề kiểm tra thử - Khối 10", color: "#827717", category: "THPT" },
  { id: 6, title: "THPT - Đề kiểm tra thử - Khối 11", color: "#6a1b9a", category: "THPT" },
  { id: 7, title: "THPT - Đề kiểm tra thử - Khối 12", color: "#4527a0", category: "THPT" },
  { id: 8, title: "TiH - Đề kiểm tra thử - Khối 1", color: "#ef6c00", category: "TiH" },
  { id: 9, title: "TiH - Đề kiểm tra thử - Khối 2", color: "#004d40", category: "TiH" },
  { id: 10, title: "TiH - Đề kiểm tra thử - Khối 3", color: "#b71c1c", category: "TiH" },
  { id: 11, title: "TiH - Đề kiểm tra thử - Khối 4", color: "#1565c0", category: "TiH" },
  { id: 12, title: "TiH - Đề kiểm tra thử - Khối 5", color: "#558b2f", category: "TiH" },
];

export function MainContent() {
  const [searchText, setSearchText] = useState("");
  const [publicOnly, setPublicOnly] = useState(false);
  const [enrolledOnly, setEnrolledOnly] = useState(false);

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-6 py-2">
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <a href="#" className="hover:text-blue-700 transition-colors">Trang chủ</a>
          <span>/</span>
          <span className="text-gray-800">Tất cả khóa học</span>
        </div>
      </div>

      <div className="p-6 max-w-7xl">
        {/* Page title - Moodle style */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#1a237e" }}>
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-gray-900" style={{ fontSize: "22px" }}>Tất cả khóa học</h1>
            <p className="text-sm text-gray-500">Tìm và đăng ký các khóa học trên hệ thống Vinschool LMS</p>
          </div>
        </div>

        {/* Search/filter bar - Moodle style */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <input
                type="text"
                placeholder="Tìm kiếm theo tên khóa học..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
              />
              <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 select-none">
              <input
                type="checkbox"
                checked={publicOnly}
                onChange={(e) => setPublicOnly(e.target.checked)}
                className="w-4 h-4 accent-blue-700 rounded"
              />
              Chỉ khóa học công khai
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 select-none">
              <input
                type="checkbox"
                checked={enrolledOnly}
                onChange={(e) => setEnrolledOnly(e.target.checked)}
                className="w-4 h-4 accent-blue-700 rounded"
              />
              Chỉ khóa học đã ghi danh
            </label>

            <button
              className="px-5 py-2 text-white text-sm rounded transition-colors"
              style={{ background: "#1a237e" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#283593")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#1a237e")}
            >
              Tìm kiếm
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            Hiển thị <span className="text-gray-800">{filtered.length}</span> khóa học
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Sắp xếp:</span>
            <button className="flex items-center gap-1 text-gray-700 hover:text-blue-700 transition-colors">
              Tên khóa học <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Course grid - Moodle card style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
            >
              {/* Course banner */}
              <div
                className="h-[100px] relative flex items-end p-3"
                style={{
                  background: `linear-gradient(135deg, ${course.color} 0%, ${course.color}cc 100%)`,
                }}
              >
                {/* Category badge */}
                <span className="absolute top-2 right-2 bg-black/20 text-white text-xs px-2 py-0.5 rounded">
                  {course.category}
                </span>
                <h3 className="text-white text-sm leading-snug group-hover:underline">{course.title}</h3>
              </div>
              {/* Card footer */}
              <div className="px-3 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <BookOpen size={12} />
                  <span>Vinschool</span>
                </div>
                <button
                  className="text-xs px-3 py-1 rounded text-white transition-colors"
                  style={{ background: "#1a237e" }}
                >
                  Xem
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
