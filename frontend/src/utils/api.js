import axios from "axios";

// Base API instance
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (email, password) => {
    return api.post("/auth/login", { email, password });
  },
  
  register: async (userData) => {
    return api.post("/auth/register", userData);
  },
  
  logout: async () => {
    return api.post("/auth/logout");
  },
  
  getProfile: async () => {
    return api.get("/auth/profile");
  },
  
  updateProfile: async (userData) => {
    return api.put("/auth/profile", userData);
  }
};

// Reports API
export const reportsAPI = {
  // Create
  submitReport: async (reportData) => {
    return api.post("/reports", reportData);
  },
  
  // Read
  getReports: async (params = {}) => {
    return api.get("/reports", { params });
  },
  
  getReport: async (id) => {
    return api.get(`/reports/${id}`);
  },
  
  getMyReports: async (params = {}) => {
    return api.get("/reports/my-reports", { params });
  },
  
  // Update
  updateReport: async (id, reportData) => {
    return api.put(`/reports/${id}`, reportData);
  },
  
  // Delete
  deleteReport: async (id) => {
    return api.delete(`/reports/${id}`);
  },
  
  // Export
  exportReports: async (params = {}) => {
    return api.get("/reports/export", { 
      params,
      responseType: 'blob'
    });
  },
  
  // Statistics
  getReportStats: async () => {
    return api.get("/reports/stats");
  }
};

// Courses API
export const coursesAPI = {
  getCourses: async () => {
    return api.get("/courses");
  },
  
  getCourse: async (id) => {
    return api.get(`/courses/${id}`);
  },
  
  createCourse: async (courseData) => {
    return api.post("/courses", courseData);
  },
  
  updateCourse: async (id, courseData) => {
    return api.put(`/courses/${id}`, courseData);
  },
  
  deleteCourse: async (id) => {
    return api.delete(`/courses/${id}`);
  },
  
  getCoursesByFaculty: async (facultyId) => {
    return api.get(`/courses/faculty/${facultyId}`);
  }
};

// Classes API
export const classesAPI = {
  getClasses: async () => {
    return api.get("/classes");
  },
  
  getClass: async (id) => {
    return api.get(`/classes/${id}`);
  },
  
  createClass: async (classData) => {
    return api.post("/classes", classData);
  },
  
  updateClass: async (id, classData) => {
    return api.put(`/classes/${id}`, classData);
  },
  
  deleteClass: async (id) => {
    return api.delete(`/classes/${id}`);
  },
  
  getClassesByProgram: async (programId) => {
    return api.get(`/classes/program/${programId}`);
  }
};

// Users API
export const usersAPI = {
  getUsers: async () => {
    return api.get("/users");
  },
  
  getUser: async (id) => {
    return api.get(`/users/${id}`);
  },
  
  createUser: async (userData) => {
    return api.post("/users", userData);
  },
  
  updateUser: async (id, userData) => {
    return api.put(`/users/${id}`, userData);
  },
  
  deleteUser: async (id) => {
    return api.delete(`/users/${id}`);
  },
  
  getLecturers: async () => {
    return api.get("/users/lecturers");
  },
  
  updateUserRole: async (id, role) => {
    return api.patch(`/users/${id}/role`, { role });
  }
};

// Faculties API
export const facultiesAPI = {
  getFaculties: async () => {
    return api.get("/faculties");
  },
  
  getFaculty: async (id) => {
    return api.get(`/faculties/${id}`);
  },
  
  createFaculty: async (facultyData) => {
    return api.post("/faculties", facultyData);
  },
  
  updateFaculty: async (id, facultyData) => {
    return api.put(`/faculties/${id}`, facultyData);
  },
  
  deleteFaculty: async (id) => {
    return api.delete(`/faculties/${id}`);
  }
};

// Departments API
export const departmentsAPI = {
  getDepartments: async () => {
    return api.get("/departments");
  },
  
  getDepartment: async (id) => {
    return api.get(`/departments/${id}`);
  },
  
  createDepartment: async (departmentData) => {
    return api.post("/departments", departmentData);
  },
  
  updateDepartment: async (id, departmentData) => {
    return api.put(`/departments/${id}`, departmentData);
  },
  
  deleteDepartment: async (id) => {
    return api.delete(`/departments/${id}`);
  },
  
  getDepartmentsByFaculty: async (facultyId) => {
    return api.get(`/departments/faculty/${facultyId}`);
  }
};

// Programs API
export const programsAPI = {
  getPrograms: async () => {
    return api.get("/programs");
  },
  
  getProgram: async (id) => {
    return api.get(`/programs/${id}`);
  },
  
  createProgram: async (programData) => {
    return api.post("/programs", programData);
  },
  
  updateProgram: async (id, programData) => {
    return api.put(`/programs/${id}`, programData);
  },
  
  deleteProgram: async (id) => {
    return api.delete(`/programs/${id}`);
  },
  
  getProgramsByDepartment: async (departmentId) => {
    return api.get(`/programs/department/${departmentId}`);
  }
};

// Ratings API
export const ratingsAPI = {
  getRatings: async () => {
    return api.get("/ratings");
  },
  
  getRating: async (id) => {
    return api.get(`/ratings/${id}`);
  },
  
  submitRating: async (ratingData) => {
    return api.post("/ratings", ratingData);
  },
  
  updateRating: async (id, ratingData) => {
    return api.put(`/ratings/${id}`, ratingData);
  },
  
  deleteRating: async (id) => {
    return api.delete(`/ratings/${id}`);
  },
  
  getRatingsByReport: async (reportId) => {
    return api.get(`/ratings/report/${reportId}`);
  },
  
  getMyRatings: async () => {
    return api.get("/ratings/my-ratings");
  }
};

// Dashboard API
export const dashboardAPI = {
  getOverview: async () => {
    return api.get("/dashboard/overview");
  },
  
  getLecturerStats: async () => {
    return api.get("/dashboard/lecturer-stats");
  },
  
  getFacultyStats: async () => {
    return api.get("/dashboard/faculty-stats");
  },
  
  getRecentActivity: async () => {
    return api.get("/dashboard/recent-activity");
  }
};

// Database Management API
export const databaseAPI = {
  getAllTables: async () => {
    return api.get("/tables/all");
  },
  
  getTableData: async (tableName, params = {}) => {
    return api.get(`/tables/${tableName}`, { params });
  },
  
  getTableInfo: async (tableName) => {
    return api.get(`/tables/${tableName}/info`);
  },
  
  executeQuery: async (query) => {
    return api.post("/query", { query });
  },
  
  backupDatabase: async () => {
    return api.get("/backup", { responseType: 'blob' });
  }
};

// File Upload API
export const uploadAPI = {
  uploadFile: async (file, onProgress = null) => {
    const formData = new FormData();
    formData.append("file", file);
    
    return api.post("/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onProgress,
    });
  },
  
  uploadMultiple: async (files, onProgress = null) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });
    
    return api.post("/upload/multiple", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onProgress,
    });
  }
};

// Export all APIs
export {
  api as default,
  authAPI,
  reportsAPI,
  coursesAPI,
  classesAPI,
  usersAPI,
  facultiesAPI,
  departmentsAPI,
  programsAPI,
  ratingsAPI,
  dashboardAPI,
  databaseAPI,
  uploadAPI
};

// Legacy functions for backward compatibility
export const login = authAPI.login;
export const register = authAPI.register;
export const getCourses = coursesAPI.getCourses;
export const submitReport = reportsAPI.submitReport;