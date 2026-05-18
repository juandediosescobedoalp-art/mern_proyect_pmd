import {Router} from 'express';

import {login, register} from '../controllers/authController.js';
import validate from '../validators/authValidator.js';
import {loginValidator, registerValidator} from '../validators/authValidator.js';

const router = Router();

router.post('/register',registerValidation, validate,register);
router.post('/login', validate(loginValidator), login);

export default router;
