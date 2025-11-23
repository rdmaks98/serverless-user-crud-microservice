import { createUser } from '../services/userServices.js';
import { success, failure } from '../utils/response.js';
import { validateCreate } from '../utils/validation.js';


export const handler = async (event) => {
    try {
        const body = event.body ? JSON.parse(event.body) : null;
        const err = validateCreate(body);
        if (err) return failure(err, 400);


        const user = await createUser(body);
        return success(user, 'User created', 201);
    } catch (e) {
        return failure(e.message || 'Error', 500);
    }
};