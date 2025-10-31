import { useEffect, useState } from "react";
import type { IUseEmployeeService } from "../services/EmployeeService";
import type { Employee, EmployeeDataItem } from "../interfaces/Employee";
import {
  formatEmployeeGroupedByArea,
  formatEmployeeToDataItem,
} from "@/utils/employeeFormatter.util";

export const useEmployeesListController = (
  employeeService: IUseEmployeeService
) => {
  const [employees, setEmployees] = useState<
    Record<string, EmployeeDataItem[]>
  >({});
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const onInit = async () => {
    setIsLoading(true);
    const data = await employeeService.getEmployees();
    if (data) {
      const formatedEmployees = formatEmployeeGroupedByArea(
        data.map((employee: Employee) => formatEmployeeToDataItem(employee))
      );
      setEmployees(formatedEmployees);
    } else {
      setError("Hubo un error al cargar los empleados.");
    }
    setIsLoading(false);
  };

  useEffect(() => {
    onInit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {
    employees,
    isLoading,
    error,
  };
};
