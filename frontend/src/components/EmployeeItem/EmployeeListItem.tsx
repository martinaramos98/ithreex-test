import type { EmployeeDataItem } from "@/interfaces/Employee";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "../ui/item";
import { ChevronRightIcon, UserRound } from "lucide-react";
import { useNavigate } from "react-router";
export interface EmployeeListItemProps {
  employee: EmployeeDataItem;
}
export const EmployeeListItem: React.FC<EmployeeListItemProps> = (props) => {
  const navigate = useNavigate();
  const onNavigeteToDetails = () => {
    navigate(`/employees/${props.employee.id}`);
  };
  return (
    <Item variant={"outline"}>
      <ItemHeader>
        {props.employee.firstName} {props.employee.lastName}
      </ItemHeader>
      <ItemMedia className="size-5">
        <UserRound />
      </ItemMedia>
      <ItemContent>
        <ItemTitle></ItemTitle>
        <ItemDescription className="flex flex-row justify-around flex-wrap">
          <div>
            <p>
              Edad: <b>{props.employee.edad}</b>
            </p>
          </div>
          <div>
            <p>
              Telefono: <b>{props.employee.phone}</b>
            </p>
          </div>
          <div>
            <p>
              Antiguedad: <b>{props.employee.antiguedad}</b>
            </p>
          </div>
        </ItemDescription>
      </ItemContent>
      <ItemActions onClick={onNavigeteToDetails}>
        <ChevronRightIcon className="size-4" />
      </ItemActions>
    </Item>
  );
};
