import { Router, Request, Response } from 'express';
import crypto from 'crypto';

const router = Router();

// Store generated keys temporarily (in memory only)
let generatedPrivateKey: string | null = null;
let generatedPublicKey: string | null = null;

// Generate RSA key pair
router.post('/generate-keys', (req: Request, res: Response) => {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        privateKeyEncoding: { type: 'pkcs1', format: 'pem' },
        publicKeyEncoding: { type: 'pkcs1', format: 'pem' }
    });
    
    generatedPrivateKey = privateKey;
    generatedPublicKey = publicKey;
    
    res.json({
        success: true,
        publicKey: publicKey
    });
});

// Sign a message
router.post('/sign', (req: Request, res: Response) => {
    const { message } = req.body;
    
    if (!generatedPrivateKey) {
        return res.status(400).json({ success: false, error: 'Generate keys first' });
    }
    
    const sign = crypto.createSign('SHA256');
    sign.update(message);
    sign.end();
    
    const signature = sign.sign(generatedPrivateKey, 'base64');
    
    res.json({
        success: true,
        signature: signature
    });
});

// Verify a signature
router.post('/verify', (req: Request, res: Response) => {
    const { message, signature } = req.body;
    
    if (!generatedPublicKey) {
        return res.status(400).json({ success: false, error: 'Generate keys first' });
    }
    
    const verify = crypto.createVerify('SHA256');
    verify.update(message);
    verify.end();
    
    const isValid = verify.verify(generatedPublicKey, signature, 'base64');
    
    res.json({
        success: true,
        isValid: isValid
    });
});

export default router;