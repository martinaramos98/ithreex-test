import type { EmployeeDTO } from "../models/Employee.js";
export interface IEmployeeService {
    getEmployeeById(id: string): Promise<EmployeeDTO | null>;
    getAllEmployees(): Promise<EmployeeDTO[]>;
}
//# sourceMappingURL=IEmployeeService.d.ts.map