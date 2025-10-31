import type {
  Employee,
  EmployeeBase,
  EmployeeDataItem,
} from "../interfaces/Employee";

export function formatEmployeeDates(employee: EmployeeBase): Employee {
  return {
    ...employee,
    birthDate: new Date(employee.birthDate),
    hiredAt: new Date(employee.hiredAt),
  };
}

export function formatEmployeeToDataItem(employee: Employee): EmployeeDataItem {
  const currentYear = new Date().getFullYear();
  const birthYear = employee.birthDate.getFullYear();
  const hireYear = employee.hiredAt.getFullYear();

  return {
    ...employee,
    edad: currentYear - birthYear,
    antiguedad: currentYear - hireYear,
  };
}

export function formatEmployeeGroupedByArea(
  employees: EmployeeDataItem[]
): Record<string, EmployeeDataItem[]> {
  return employees.reduce((acc, employee) => {
    const area = employee.area.name;
    if (!acc[area]) {
      acc[area] = [];
    }
    acc[area].push(employee);
    return acc;
  }, {} as Record<string, EmployeeDataItem[]>);
}
