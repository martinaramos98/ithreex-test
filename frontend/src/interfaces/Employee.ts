export interface EmployeeBase {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  birthDate: string;
  area: Area;
  hiredAt: string;
}

export interface Employee extends Omit<EmployeeBase, "hiredAt" | "birthDate"> {
  hiredAt: Date;
  birthDate: Date;
}

export interface EmployeeDataItem
  extends Omit<EmployeeBase, "hiredAt" | "birthDate"> {
  edad: number;
  antiguedad: number;
}

export interface Area {
  id: string;
  name: string;
  description: string;
}
