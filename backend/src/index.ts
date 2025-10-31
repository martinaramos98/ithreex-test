import { configDotenv } from "dotenv";
import { type Express } from "express";
import express from "express";
import { PrismaClient } from "./generated/prisma/client.js";
import { EmployeeController } from "./controllers/EmployeeController.js";
import { EmployeeService } from "./services/EmployeeService.js";
import type { IEmployeeController } from "./interfaces/IEmployeeController.js";
import { EmployeeRepository } from "./repositories/EmployeeRepository.js";
import { EmployeeRouter } from "./routes/employeeRoutes.js";
import cors from "cors";
configDotenv();

const app: Express = express();
const prisma = new PrismaClient();
// === EMPLOYEE ROUTE SETUP ===

const employeeRepository = new EmployeeRepository(prisma);
const employeeService = new EmployeeService(employeeRepository);
const employeeController: IEmployeeController = new EmployeeController(
  employeeService
);
const employeeRouter = EmployeeRouter(employeeController);

app.use(cors());
app.use(express.json());
app.use("/employees", employeeRouter);

app.get("/health", (req, res) => {
  res.status(200).send("Alive");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
