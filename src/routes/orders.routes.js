import { Router } from 'express';


const orderRoutes = Router();

orderRoutes.get('/orders/:id', getOrder);
orderRoutes.post('/orders', createOrder);



export default orderRoutes;