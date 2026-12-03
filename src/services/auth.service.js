// acá comprobamos credenciales de usuario para generar token

import { generateToken } from '../utils/token-generator.js';

export const loginUser = async (email, password) => {

    const adminEmail = process.env.ADMIN_EMAIL;

    const adminPassword = process.env.ADMIN_PASSWORD;

    if (email !== adminEmail || password !== adminPassword) {
        return null;
    }
  
    const user = {
        id: 1,
        email: adminEmail
    };

    const token = generateToken(user);

    return {
        user,
        token
    };
};

