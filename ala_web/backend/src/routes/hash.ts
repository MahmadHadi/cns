import { Router, Request, Response } from 'express';
import crypto from 'crypto';

const router = Router();

router.post('/compare', (req: Request, res: Response) => {
    const { originalMessage, modifiedMessage } = req.body;
    
    const sha1Original = crypto.createHash('sha1').update(originalMessage).digest('hex');
    const sha256Original = crypto.createHash('sha256').update(originalMessage).digest('hex');
    const sha512Original = crypto.createHash('sha512').update(originalMessage).digest('hex');
    
    const sha1Modified = crypto.createHash('sha1').update(modifiedMessage).digest('hex');
    const sha256Modified = crypto.createHash('sha256').update(modifiedMessage).digest('hex');
    const sha512Modified = crypto.createHash('sha512').update(modifiedMessage).digest('hex');
    
    res.json({
        success: true,
        original: {
            sha1: sha1Original,
            sha256: sha256Original,
            sha512: sha512Original
        },
        modified: {
            sha1: sha1Modified,
            sha256: sha256Modified,
            sha512: sha512Modified
        }
    });
});

export default router;