

import express from 'express';
import {
    getAll,
    getById,
    create,
    remove
} from '../controllers/products.controller.js';


const router = express.Router();

router.get('/', getAll);

router.get('/:id', getById);

router.post('/create', create);

router.delete('/:id', remove);

export default router;

