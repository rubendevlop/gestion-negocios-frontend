export const hasPermission = (permissions = [], requiredPermission) =>
  permissions.includes("*") || permissions.includes(requiredPermission);
