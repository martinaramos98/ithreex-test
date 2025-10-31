import { EmployeeList } from "@/components/EmployeesListContainer/EmployeeList";
import { useEmployeeService } from "@/services/EmployeeService";

export const Home: React.FC = () => {
  const employeeService = useEmployeeService();
  return (
    <article>
      <h1 className="mb-2 font-bold text-xl ">Empleados de la empresa</h1>
      <EmployeeList employeeService={employeeService} />
    </article>
  );
}
