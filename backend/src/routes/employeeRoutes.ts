import { Router } from "express";
import type { IEmployeeController } from "../interfaces/IEmployeeController.js";

export const EmployeeRouter = (
  employeeController: IEmployeeController
): Router => {
  const router = Router();
  router.get("/:id", (req, res, next) =>
    employeeController.getById(req, res, next)
  );
  router.get("/", (req, res, next) =>
    employeeController.getAll(req, res, next)
  );
  return router;
};
