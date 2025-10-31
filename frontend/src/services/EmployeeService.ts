import axios from "axios";
import type { Employee, EmployeeBase } from "../interfaces/Employee";
import { formatEmployeeDates } from "../utils/employeeFormatter.util";

export interface IUseEmployeeService {
  getEmployees: () => Promise<Employee[] | undefined>;
  getEmployeeById: (id: string) => Promise<Employee | null>;
}
export const useEmployeeService = (): IUseEmployeeService => {
  const getEmployees = async () => {
    try {
      const response = await axios.get<EmployeeBase[]>(
        `${import.meta.env.VITE_API_URL}/employees`
      );

      return response.data.map((emp) => formatEmployeeDates(emp));
    } catch (error) {
      console.error("Error fetching employees:", error);
      return undefined;
    }
  };

  const getEmployeeById = async (id: string) => {
    try {
      const response = await axios.get<EmployeeBase>(
        `${import.meta.env.VITE_API_URL}/employees/${id}`
      );
      return formatEmployeeDates(response.data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      return null;
    }
  };

  return {
    getEmployees,
    getEmployeeById,
  };
};
