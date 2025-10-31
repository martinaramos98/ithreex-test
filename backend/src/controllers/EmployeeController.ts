import type { Request, Response, NextFunction } from "express";
import type { IEmployeeController } from "../interfaces/IEmployeeController.js";
import type { IEmployeeService } from "../interfaces/IEmployeeService.js";

export class EmployeeController implements IEmployeeController {
  private employeeService: IEmployeeService;
  constructor(employeeService: IEmployeeService) {
    this.employeeService = employeeService;
  }
  async getById(req: Request<{ id: string }>, res: Response): Promise<void> {
    try {
      const employee = await this.employeeService.getEmployeeById(
        req.params.id
      );
      if (!employee) {
        res.status(404).json({ error: "Employee not found" });
        return;
      }
      res.json(employee);
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        details: (error as Error).message,
      });
    }
  }
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const employees = await this.employeeService.getAllEmployees();
      res.json(employees);
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        details: (error as Error).message,
      });
    }
  }
}
