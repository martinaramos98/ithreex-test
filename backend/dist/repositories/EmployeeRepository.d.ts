import type { PrismaClient } from "@prisma/client";
import type { IEmployeeRepository } from "../interfaces/IEmployeeRepository.js";
import type { IEmployee } from "../models/Employee.js";
export declare class EmployeeRepository implements IEmployeeRepository {
    private prisma;
    constructor(prisma: PrismaClient);
    getById(id: string): Promise<IEmployee | null>;
    getAll(): Promise<IEmployee[]>;
}
//# sourceMappingURL=EmployeeRepository.d.ts.map