export class EmployeeService {
    employeeRepository;
    constructor(employeeRepository) {
        this.employeeRepository = employeeRepository;
    }
    async getEmployeeById(id) {
        try {
            const employee = await this.employeeRepository.getById(id);
            if (!employee) {
                return null;
            }
            return employee;
        }
        catch (error) {
            throw new Error("Employee Service: Error getting employee by ID", {
                cause: { error },
            });
        }
    }
    async getAllEmployees() {
        try {
            const employees = await this.employeeRepository.getAll();
            return employees;
        }
        catch (error) {
            console.error(error);
            throw new Error("Employee Service: Error getting all employees", {
                cause: { error },
            });
        }
    }
}
//# sourceMappingURL=EmployeeService.js.map