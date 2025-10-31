import type { PrismaClient } from "@prisma/client";
import type { IEmployeeRepository } from "../interfaces/IEmployeeRepository.js";
import type { IEmployee } from "../models/Employee.js";
// import { Employee } from "@prisma/client";
export class EmployeeRepository implements IEmployeeRepository {
  private prisma: PrismaClient;
  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }
  async getById(id: string): Promise<IEmployee | null> {
    try {
      const result = await this.prisma.employee.findUnique({
        where: { id },
        include: { area: true },
      });
      return result;
    } catch (error) {
      throw new Error("Employee Repository: Error fetching employee by ID", {
        cause: { error },
      });
    }
  }
  async getAll(): Promise<IEmployee[]> {
    try {
      const result = await this.prisma.employee.findMany({
        include: { area: true },
      });
      return result;
    } catch (error) {
      console.error(error);
      throw new Error("Employee Repository: Error fetching all employees", {
        cause: { error },
      });
    }
  }
}
