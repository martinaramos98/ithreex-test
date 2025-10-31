export class EmployeeController {
    employeeService;
    constructor(employeeService) {
        this.employeeService = employeeService;
    }
    async getById(req, res) {
        try {
            const employee = await this.employeeService.getEmployeeById(req.params.id);
            if (!employee) {
                res.status(404).json({ error: "Employee not found" });
                return;
            }
            res.json(employee);
        }
        catch (error) {
            res.status(500).json({
                error: "Internal Server Error",
                details: error.message,
            });
        }
    }
    async getAll(req, res) {
        try {
            const employees = await this.employeeService.getAllEmployees();
            res.json(employees);
        }
        catch (error) {
            res.status(500).json({
                error: "Internal Server Error",
                details: error.message,
            });
        }
    }
}
//# sourceMappingURL=EmployeeController.js.map