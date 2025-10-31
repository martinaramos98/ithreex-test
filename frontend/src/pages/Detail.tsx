import { EmployeeViewDetail } from "@/components/EmployeeDetailView/EmployeeViewDetail";
import { useEmployeeService } from "@/services/EmployeeService";

export const DetailPage = () => {
  const employeeService = useEmployeeService();
  return (
  <article className="w-fit h-fit lg:p-2 p-1">
    <EmployeeViewDetail employeeService={employeeService} />
  </article>
  )

}