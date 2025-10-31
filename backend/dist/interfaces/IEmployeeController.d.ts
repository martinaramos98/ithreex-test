import type { Request, Response, NextFunction } from "express";
export interface IEmployeeController {
    getById(req: Request<{
        id: string;
    }>, res: Response, next: NextFunction): void | Promise<void>;
    getAll(req: Request, res: Response, next: NextFunction): void | Promise<void>;
}
//# sourceMappingURL=IEmployeeController.d.ts.map