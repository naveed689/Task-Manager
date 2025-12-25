export const BASE_URL = "http://localhost:8000";

// utils/apiPaths.js
export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register", // Register a new user (admin or user)
        LOGIN: "/api/auth/login", // Authenticate user & return JWT token
        GET_PROFILE: "/api/auth/profile", // Get logged-in user details

    },

    PASSWORD: {
        FORGOT: "/api/password/forgot-password",
        RESET: "/api/password/reset-password",
    },

    USERS: {
        GET_ALL_USERS: "/api/users", // Get all users (admin only)
        GET_USER_BY_ID: (userId) => `/api/user/${userId}`, // Get user by id
        CREATE_USER: "/api/users", // Create a new user (admin only)
        UPDATE_USER_INFO: "/api/users/update-info", // update user details
        UPDATE_PASSWORD: "/api/users/update-password", // update user password
        UPDATE_PROFILE_PIC: "/api/users/update-profile-pic", // update user profile-pic
        //DELETE_USER: (userId) => `/api/users/update-delete`, // Delete user
    },

    TASKS: {
        GET_DASHBOARD_DATA: "/api/tasks/dashboard-data", // Get Dashboard Data
        GET_USER_DASHBOARD_DATA: "/api/tasks/user-dashboard-data", // Get User Dashboard Data
        GET_ALL_TASKS: "/api/tasks", // Get all tasks (Admin: all, User: only assigned tasks)
        GET_TASK_BY_ID: (taskId) => `/api/tasks/${taskId}`, // Get task by ID
        CREATE_TASK: "/api/tasks", // Create a new task (Admin only)
        UPDATE_TASK: (taskId) => `/api/tasks/${taskId}`, // Update task details
        DELETE_TASK: (taskId) => `/api/tasks/${taskId}`, // Delete a task (Admin only)      
        UPDATE_TASK_STATUS: (taskId) => `/api/tasks/${taskId}/status`, // Update task status
        UPDATE_TODO_CHECKLIST: (taskId) => `/api/tasks/${taskId}/todo`, // Update todo checklist
    },
      
    REPORTS: {
        EXPORT_TASKS: "/api/reports/export/tasks",
        EXPORT_USERS: "/api/reports/export/users",
    },

    IMAGE: {
        UPLOAD_IMAGE: "api/auth/upload-image",
    }
};