import { configDotenv } from "dotenv";
import {} from "express";
import express from "express";
import { PrismaClient } from "./generated/prisma/client.js";
import { EmployeeController } from "./controllers/EmployeeController.js";
import { EmployeeService } from "./services/EmployeeService.js";
import { EmployeeRepository } from "./repositories/EmployeeRepository.js";
import { EmployeeRouter } from "./routes/employeeRoutes.js";
configDotenv();
const app = express();
const prisma = new PrismaClient();
// === EMPLOYEE ROUTE SETUP ===
const employeeRepository = new EmployeeRepository(prisma);
const employeeService = new EmployeeService(employeeRepository);
const employeeController = new EmployeeController(employeeService);
const employeeRouter = EmployeeRouter(employeeController);
app.use(express.json());
app.use("/employees", employeeRouter);
app.get("/health", (req, res) => {
    res.status(200).send("Alive");
});
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
//# sourceMappingURL=index.js.map