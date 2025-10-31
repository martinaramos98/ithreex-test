import type { IEmployee } from "../models/Employee.js";
export interface IEmployeeRepository {
    getById(id: string): Promise<IEmployee | null>;
    getAll(): Promise<IEmployee[]>;
}
//# sourceMappingURL=IEmployeeRepository.d.ts.map