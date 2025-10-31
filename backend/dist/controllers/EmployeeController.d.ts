import type { Request, Response } from "express";
import type { IEmployeeController } from "../interfaces/IEmployeeController.js";
import type { IEmployeeService } from "../interfaces/IEmployeeService.js";
export declare class EmployeeController implements IEmployeeController {
    private employeeService;
    constructor(employeeService: IEmployeeService);
    getById(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
    getAll(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=EmployeeController.d.ts.map