import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
import RateLimit from "express-rate-limit";
import path from "node:path";
import { downloadImagesStream } from "@src/middleware/downloadImagesStream";
import { sessionToken } from "@src/middleware/sessionToken";
import { pinoHttpLogger } from "@src/middleware/pinoHttpLogger";
import { isEcmaScript, isEnv } from "@src/_utils/isEnv";
// import { imagesAccessCors } from "@src/middleware/remoteAccess";
// import * as StepFunction from "@libs/stepFunctions";
// import { ROUTE_TASK } from "@libs/stepFunctions/task/config";
// import { taskStepFunction } from "@libs/stepFunctions/task/stepFunction";

const app = express();
app.disable("x-powered-by");

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);

app.use(cookieParser());

app.use(express.json({ limit: "1mb" }));
app.use(
  bodyParser.urlencoded({
    extended: true
  })
);

app.use(pinoHttpLogger);

const requestsLimiter = RateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 200
});
app.use(requestsLimiter);

const origin = process.env.REACT_API_PORT;
app.use(
  cors({
    origin: `http://localhost:${origin && origin}`, // Allow frontend origin
    credentials: true
  })
);

// Serve images
const loadPath =
  isEnv("production") && isEcmaScript("esbuild")
    ? `../${process.env.UPLOADS}`
    : `../../${process.env.UPLOADS}`;

// Serve images from fs
app.use(
  "/uploads",
  express.static(path.join(__dirname, loadPath), { 
    fallthrough: false, 
    index: false
  })
);

// Serve images from mini.io
app.use("/download-stream", sessionToken, downloadImagesStream);

app.use(bodyParser.json());
app.use(morgan("dev"));

// custom registering listeners for step functions
// StepFunction.initEvent();
// StepFunction.createRoute(ROUTE_TASK, taskStepFunction);
// StepFunction.createRoute(ROUTE_MAILS, mailsStepFunction);

export default app;
