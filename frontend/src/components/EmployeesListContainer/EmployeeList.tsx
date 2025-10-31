import { useEmployeesListController } from "@/hooks/useEmployeesListController";
import type { IUseEmployeeService } from "@/services/EmployeeService";
import { Spinner } from "../ui/spinner";
import { EmployeeListItem } from "../EmployeeItem/EmployeeListItem";
import { Card, CardContent, CardTitle } from "../ui/card";

export interface EmployeeProps {
  employeeService: IUseEmployeeService;
}
export const EmployeeList: React.FC<EmployeeProps> = ({ employeeService }) => {
  const employeeListHook = useEmployeesListController(employeeService);
  return (
    <>
      {employeeListHook.isLoading ? (
        <Spinner />
      ) : (
        <>
          {employeeListHook.error && <p>Error: {employeeListHook.error}</p>}
          {employeeListHook.employees && (
            <>
              {Array.from(Object.entries(employeeListHook.employees)).map(
                ([area, employees]) => (
                  <Card key={area}>
                    <CardTitle>
                      <h2 className="pl-6 text-start">Area de: {area}</h2>
                    </CardTitle>
                    <CardContent>
                      <ul>
                        {employees.map((employee) => (
                          <EmployeeListItem
                            key={employee.id}
                            employee={employee}
                          />
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              )}
            </>
          )}
        </>
      )}
    </>
  );
};
