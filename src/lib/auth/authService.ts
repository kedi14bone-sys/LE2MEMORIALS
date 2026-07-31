import { AuthUser, LoginCredentials, AuthResponse, IAuthServiceAdapter, UserRole } from "@/types/auth";

export const AUTH_COOKIE_NAME = "le2_auth_token";

export const MOCK_ADMIN_USER: AuthUser = {
  id: "admin-001",
  email: "admin@le2memorials.co.za",
  fullName: "System Administrator",
  role: "admin",
  createdAt: "2026-01-01T00:00:00Z",
};

/**
 * MockAuthAdapter handles authentication during development and initial production release.
 * Admin authentication is verified against the official admin credentials.
 * Customer authentication is structured for future DB connection.
 */
export class MockAuthAdapter implements IAuthServiceAdapter {
  async login(credentials: LoginCredentials, expectedRole: UserRole): Promise<AuthResponse> {
    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password || "";

    if (!email || !password) {
      return {
        success: false,
        error: "Email and password are required.",
      };
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    if (expectedRole === "admin") {
      if (email === "admin@le2memorials.co.za" && password === "Admin@123") {
        return {
          success: true,
          user: MOCK_ADMIN_USER,
          token: "mock-admin-jwt-token-le2-2026",
          message: "Admin login successful",
        };
      } else {
        return {
          success: false,
          error: "Invalid email or password",
        };
      }
    }

    if (expectedRole === "customer") {
      // Currently, no registered customer accounts exist in the initial release.
      // When database integration is active, this method delegates to DatabaseAuthAdapter.
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    return {
      success: false,
      error: "Invalid email or password",
    };
  }

  async logout(): Promise<void> {
    // Session cleared on server cookie and local state
    return Promise.resolve();
  }

  async getCurrentSession(): Promise<AuthUser | null> {
    // In server environment or browser token check
    return null;
  }

  async registerPlaceholder(data: Record<string, any>): Promise<AuthResponse> {
    return {
      success: true,
      message: "Customer registration request received. A representative will verify your memorial order details.",
    };
  }
}

/**
 * DatabaseAuthAdapter Blueprint (Future Integration Ready)
 * 
 * When backend database is connected:
 * 1. Query Users table: `SELECT * FROM users WHERE email = $1`
 * 2. Verify hashed password: `await verifyHash(credentials.password, user.password_hash)`
 * 3. Generate session JWT / cookie: `createSessionToken(user.id, user.role)`
 * 4. Load Customer Profile: `SELECT * FROM customer_profiles WHERE user_id = user.id`
 * 5. Scoped queries: Fetch orders, quotes, payments, messages filtered strictly by `user_id`.
 */
export class DatabaseAuthAdapter implements IAuthServiceAdapter {
  async login(credentials: LoginCredentials, expectedRole: UserRole): Promise<AuthResponse> {
    // Future implementation:
    // const user = await db.users.findUnique({ where: { email: credentials.email } });
    // if (!user || !await verifyPassword(credentials.password, user.password_hash)) {
    //   return { success: false, error: "Invalid email or password" };
    // }
    // return { success: true, user: mapDbUserToAuthUser(user) };
    throw new Error("Database auth adapter not initialized. Configure DATABASE_URL.");
  }

  async logout(): Promise<void> {}
  async getCurrentSession(): Promise<AuthUser | null> { return null; }
  async registerPlaceholder(data: Record<string, any>): Promise<AuthResponse> {
    throw new Error("Database auth adapter not initialized.");
  }
}

// Default export uses MockAuthAdapter for initial production release
export const authService = new MockAuthAdapter();
