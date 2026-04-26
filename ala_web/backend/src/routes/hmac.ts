import { Router, Request, Response } from 'express';
import crypto from 'crypto';

const router = Router();

router.post('/generate', (req: Request, res: Response) => {
    const { secretKey, message } = req.body;
    
    const hmac = crypto.createHmac('sha256', secretKey);
    hmac.update(message);
    const mac = hmac.digest('hex');
    
    res.json({
        success: true,
        mac: mac
    });
});

router.post('/verify', (req: Request, res: Response) => {
    const { secretKey, message, receivedMac } = req.body;
    
    const hmac = crypto.createHmac('sha256', secretKey);
    hmac.update(message);
    const expectedMac = hmac.digest('hex');
    
    const isValid = expectedMac === receivedMac;
    
    res.json({
        success: true,
        isValid: isValid,
        expectedMac: expectedMac
    });
});

export default router;