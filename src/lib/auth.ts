// Updated auth.ts to use API calls
import { authAPI } from "./api";

export interface User {
  id: string;
  username: string;
  role: "SUPER_ADMIN" | "ADMIN_DIVISI";
  division?: {
    id: string;
    name: string;
  };
  // ✅ ADDED: Support flat structure from backend (snake_case)
  division_id?: number;
  division_name?: string;
  perusahaan_id?: number; // ✅ NEW: Company ID from backend
  status: "active" | "inactive";
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Authentication using API (MOCKED)
import { DUMMY_USERS } from "./dummy-data";

export const authenticateUser = async (
  username: string,
  password: string
): Promise<User | null> => {
  try {
    console.log("🔐 [MOCK AUTH] Attempting login for:", username);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = DUMMY_USERS.find(u => u.username === username);

    if (user) {
      console.log("✅ [MOCK AUTH] User found:", user);

      // Mock successful response structure
      const mockResponse = {
        success: true,
        data: {
          token: "mock-jwt-token-12345",
          user: user
        }
      };

      // Store token in localStorage
      localStorage.setItem("auth_token", mockResponse.data.token);

      const userData: User = {
        ...user,
        division: user.division_id && user.division_name ? {
          id: String(user.division_id),
          name: user.division_name
        } : undefined
      };

      setCurrentUser(userData);
      return userData;
    }

    console.error("❌ [MOCK AUTH] Login failed: User not found");
    return null;
  } catch (error) {
    console.error("💥 [MOCK AUTH] Exception during login:", error);
    return null;
  }
};

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null;

  // Try to get user from localStorage first (for immediate access)
  const userData = localStorage.getItem("currentUser");
  if (userData) {
    const user = JSON.parse(userData);

    // ✅ FIXED: Ensure backward compatibility - convert flat to nested if needed
    if (user.division_id && !user.division) {
      user.division = {
        id: String(user.division_id),
        name: user.division_name || "Unknown Division"
      };
    }

    return user;
  }

  // If no local data, we should fetch from API
  // This will be handled by the components using useEffect
  return null;
};

export const setCurrentUser = (user: User | null) => {
  if (typeof window === "undefined") return;

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
  } else {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("auth_token");
  }
};

export const logout = async (): Promise<void> => {
  try {
    await authAPI.logout();
  } catch (error) {
    // Silent error handling
  } finally {
    // Clear local storage regardless of API response
    setCurrentUser(null);
  }
};

// Fetch current user from API (for components to use)
export const fetchCurrentUser = async (): Promise<User | null> => {
  try {
    const response = await authAPI.getCurrentUser();

    if (response.success && response.data) {
      setCurrentUser(response.data);
      return response.data;
    }

    return null;
  } catch (error) {
    return null;
  }
};

// ✅ Add debug function untuk check division mapping
export const debugUserDivision = (user: User | null) => {
  if (!user) {
    return;
  }

  // Debug information can be logged in development only
  if (process.env.NODE_ENV === "development") {
    // Optional: Keep debug logging only in development
  }
};
