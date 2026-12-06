import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { z } from "zod";
import patientService from "../services/patientService.ts";
import {
  NewEntrySchema,
  NewPatientSchema,
  type Entry,
  type EntryWithoutId,
  type NewPatient,
  type NonSensitivePatient,
  type Patient,
} from "../types.ts";

const router = express.Router();

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    req.body = NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const entry: EntryWithoutId = NewEntrySchema.parse(req.body);
    req.body = entry;
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  res.send(patientService.getNonSensitivePatients());
});

router.get("/:id", (req, res: Response<Patient>) => {
  const patient = patientService.findById(req.params.id);

  if (patient) {
    res.send(patient);
  } else {
    res.sendStatus(404);
  }
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
  },
);

router.post(
  "/:id/entries",
  newEntryParser,
  (
    req: Request<{ id: string }, unknown, EntryWithoutId>,
    res: Response<Entry>,
  ) => {
    const patient = patientService.findById(req.params.id);

    if (!patient) {
      res.sendStatus(404);
      return;
    }

    const addedEntry = patientService.addEntry(patient, req.body);
    res.json(addedEntry);
  },
);

router.use(errorMiddleware);

export default router;
