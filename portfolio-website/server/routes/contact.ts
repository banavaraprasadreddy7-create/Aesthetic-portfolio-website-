import { Router } from 'express';
import contact from '../../api/contact.ts';

export const contactRouter = Router();
contactRouter.all('/', (request, response) => contact(request, response));
