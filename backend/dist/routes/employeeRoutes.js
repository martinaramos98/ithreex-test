import { Router } from "express";
export const EmployeeRouter = (employeeController) => {
    const router = Router();
    router.get("/:id", (req, res, next) => employeeController.getById(req, res, next));
    router.get("/", (req, res, next) => employeeController.getAll(req, res, next));
    return router;
};
//# sourceMappingURL=employeeRoutes.js.map