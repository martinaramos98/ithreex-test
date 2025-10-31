export interface IEmployee {
    id: string;
    firstName: string;
    lastName: string;
    birthDate: string;
    hiredAt: string;
    areaId: string;
}
export interface EmployeeDTO extends Omit<IEmployee, "areaId"> {
    area: Area;
}
export interface Area {
    id: string;
    name: string;
    description: string;
}
//# sourceMappingURL=Employee.d.ts.map