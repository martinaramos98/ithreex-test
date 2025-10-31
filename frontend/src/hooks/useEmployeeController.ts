import { type EmployeeDataItem } from "@/interfaces/Employee";
import type { IUseEmployeeService } from "@/services/EmployeeService";
import { formatEmployeeToDataItem } from "@/utils/employeeFormatter.util";
import { useEffect, useState } from "react";

export const useEmployeeController = (
  employeeService: IUseEmployeeService,
  employeeId: string
) => {
  const [employee, setEmployee] = useState<EmployeeDataItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchEmployee = async () => {
      setIsLoading(true);
      const data = await employeeService.getEmployeeById(employeeId);
      if (data) {
        setEmployee(formatEmployeeToDataItem(data));
      } else {
        setError("Hubo un error al cargar el empleado.");
      }
      setIsLoading(false);
    };
    fetchEmployee();
  }, []);
  return {
    employee,
    isLoading,
    error,
  };
};
