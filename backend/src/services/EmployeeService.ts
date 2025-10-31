import type { IEmployeeRepository } from "../interfaces/IEmployeeRepository.js";
import type { IEmployeeService } from "../interfaces/IEmployeeService.js";
import type { EmployeeDTO } from "../models/Employee.js";

export class EmployeeService implements IEmployeeService {
  private employeeRepository: IEmployeeRepository;
  constructor(employeeRepository: IEmployeeRepository) {
    this.employeeRepository = employeeRepository;
  }
  async getEmployeeById(id: string): Promise<EmployeeDTO | null> {
    try {
      const employee = await this.employeeRepository.getById(id);
      if (!employee) {
        return null;
      }
      return employee as unknown as EmployeeDTO;
    } catch (error) {
      throw new Error("Employee Service: Error getting employee by ID", {
        cause: { error },
      });
    }
  }
  async getAllEmployees(): Promise<EmployeeDTO[]> {
    try {
      const employees = await this.employeeRepository.getAll();
      return employees as unknown as EmployeeDTO[];
    } catch (error) {
      console.error(error);
      throw new Error("Employee Service: Error getting all employees", {
        cause: { error },
      });
    }
  }
}
