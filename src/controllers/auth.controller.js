

import { loginUser } from '../services/auth.service.js';

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                error: 'Email y contraseña son obligatorios'
            });
        }
        
        const result = await loginUser(email, password);

        if (!result) {
            return res.status(401).json({
                error: 'Credenciales incorrectas'
            });
        }
        
        res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};

