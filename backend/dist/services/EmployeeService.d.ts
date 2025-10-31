import type { IEmployeeRepository } from "../interfaces/IEmployeeRepository.js";
import type { IEmployeeService } from "../interfaces/IEmployeeService.js";
import type { EmployeeDTO } from "../models/Employee.js";
export declare class EmployeeService implements IEmployeeService {
    private employeeRepository;
    constructor(employeeRepository: IEmployeeRepository);
    getEmployeeById(id: string): Promise<EmployeeDTO | null>;
    getAllEmployees(): Promise<EmployeeDTO[]>;
}
//# sourceMappingURL=EmployeeService.d.ts.map