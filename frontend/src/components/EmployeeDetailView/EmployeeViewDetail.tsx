import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEmployeeController } from "@/hooks/useEmployeeController";
import { useNavigate,  useParams } from "react-router";
import { Spinner } from "../ui/spinner";
import type React from "react";
import type { IUseEmployeeService } from "@/services/EmployeeService";
import { Button } from "../ui/button";

export interface EmployeeViewDetailProps {
  employeeService: IUseEmployeeService;
}
export const EmployeeViewDetail: React.FC<EmployeeViewDetailProps> = (props) => {
  const params = useParams();
  const navigate = useNavigate() 
  const employeeId = params.id;
  const goBack = () => {
    navigate(-1);
  } 
  const employeeHook = useEmployeeController(
    props.employeeService,
    employeeId!
  );
  return (
    <section>
      {employeeHook.isLoading ? (
        <Spinner />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Detalles del Empleado</CardTitle>
            <CardDescription>
              Información detallada sobre el empleado seleccionado.
            </CardDescription>
          </CardHeader>
          <CardContent className={'grid grid-cols-2 grid-rows-2 gap-4'}>
            <div>

            Nombre Completo: <b>{employeeHook.employee?.firstName} {employeeHook.employee?.lastName}</b>
            </div>
            <div>

            Edad: <b>{employeeHook.employee?.edad}</b>
            </div>
            <div>

            Antiguedad: <b>{employeeHook.employee?.antiguedad}</b>
            </div>
            <div>

            Teléfono: <b>{employeeHook.employee?.phone}</b>
            </div>
            <div>

            Area: <b>{employeeHook.employee?.area.name}</b>
            </div>

          </CardContent>
          <CardFooter>
            <Button onClick={goBack}> Volver </Button>
          </CardFooter>
        </Card>
      )}
    </section>
  );
};
