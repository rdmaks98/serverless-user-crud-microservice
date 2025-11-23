export const validateCreate = (payload) => {
    if (!payload) return 'Missing request body';
    if (!payload.name) return 'name is required';
    if (!payload.email) return 'email is required';
    if (!payload.dob) return 'dob is required';
    return null;
};