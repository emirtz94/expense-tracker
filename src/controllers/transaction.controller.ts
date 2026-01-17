import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export class TransactionController {
    public async index(_req: Request, res: Response): Promise<void> {
        try {
            res.render('home');
        } catch(error) {
            console.log({error})
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Server error');
        }
    }
}

export const transactionController = new TransactionController();