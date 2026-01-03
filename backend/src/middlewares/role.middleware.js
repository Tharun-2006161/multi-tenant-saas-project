// Role-based authorization middleware
// Restricts API access based on user role (super_admin, tenant_admin, user)

export const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role))
    return res.status(403).json({ success: false, message: 'Forbidden' });
  next();
};
