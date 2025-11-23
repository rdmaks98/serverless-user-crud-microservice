import { updateUserById } from '../services/userServices.js';
import { success, failure } from '../utils/response.js';


export const handler = async (event) => {
    try {
        const { id } = event.pathParameters || {};
        const body = event.body ? JSON.parse(event.body) : null;
        if (!id) return failure('id is required', 400);
        if (!body) return failure('Missing body', 400);


        const updated = await updateUserById(id, body);
        if (!updated) return failure('Nothing to update or invalid fields', 400);
        return success(updated, 'User updated');
    } catch (e) {
        console.log("Update Error:", e);

        return failure(e.message || 'Error', 500);
    }
};