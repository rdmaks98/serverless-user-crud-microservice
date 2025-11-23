import { success, failure } from '../utils/response.js';
import { deleteUserById } from '../services/userServices.js';



export const handler = async (event) => {
    try {
        const { id } = event.pathParameters || {};
        if (!id) return failure('id is required', 400);


        await deleteUserById(id);
        return success(null, 'User deleted');
    } catch (e) {
        return failure(e.message || 'Error', 500);
    }
};