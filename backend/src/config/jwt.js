// JWT configuration
// Reads JWT secret and expiry values from environment variables


export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = '24h';
