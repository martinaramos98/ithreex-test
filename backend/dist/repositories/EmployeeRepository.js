// import { Employee } from "@prisma/client";
export class EmployeeRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getById(id) {
        try {
            const result = await this.prisma.employee.findUnique({
                where: { id },
            });
            return result;
        }
        catch (error) {
            throw new Error("Employee Repository: Error fetching employee by ID", {
                cause: { error },
            });
        }
    }
    async getAll() {
        try {
            const result = await this.prisma.employee.findMany();
            return result;
        }
        catch (error) {
            console.error(error);
            throw new Error("Employee Repository: Error fetching all employees", {
                cause: { error },
            });
        }
    }
}
//# sourceMappingURL=EmployeeRepository.js.map