import { Router } from 'express';
import { createUser, getUsers, updateUser, deleteUser } from '../controller/useControllers';

const router = Router();

router.get('/', getUsers);
router.post('/create', createUser);
router.patch('/:email', updateUser);
router.delete('/:email', deleteUser);

export default router;
