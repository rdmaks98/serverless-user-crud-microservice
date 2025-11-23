import { getUserById } from '../services/userServices.js';
import { success, failure } from '../utils/response.js';


export const handler = async (event) => {
    try {
        const { id } = event.pathParameters || {};
        if (!id) return failure('id is required', 400);


        const user = await getUserById(id);
        if (!user) return failure('User not found', 404);
        return success(user);
    } catch (e) {
        return failure(e.message || 'Error', 500);
    }
};