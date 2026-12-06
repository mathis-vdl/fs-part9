import { Typography } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

import {
  Entry,
  HealthCheckEntry,
  HospitalEntry,
  OccupationalHealthcareEntry,
} from "../../types";
import HealthRatingBar from "../HealthRatingBar";
import { assertNever } from "../../utils";

const HospitalEntryDetails = ({ entry }: { entry: HospitalEntry }) => (
  <>
    <Typography>
      {entry.date} <LocalHospitalIcon />
    </Typography>
    <Typography>
      discharge {entry.discharge.date}: {entry.discharge.criteria}
    </Typography>
  </>
);

const OccupationalHealthcareEntryDetails = ({
  entry,
}: {
  entry: OccupationalHealthcareEntry;
}) => (
  <>
    <Typography>
      {entry.date} <WorkIcon /> {entry.employerName}
    </Typography>
    {entry.sickLeave && (
      <Typography>
        sick leave {entry.sickLeave.startDate} – {entry.sickLeave.endDate}
      </Typography>
    )}
  </>
);

const HealthCheckEntryDetails = ({ entry }: { entry: HealthCheckEntry }) => (
  <>
    <Typography>
      {entry.date} <MedicalServicesIcon />
    </Typography>
    <HealthRatingBar rating={entry.healthCheckRating} showText={false} />
  </>
);

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "Hospital":
      return <HospitalEntryDetails entry={entry} />;
    case "OccupationalHealthcare":
      return <OccupationalHealthcareEntryDetails entry={entry} />;
    case "HealthCheck":
      return <HealthCheckEntryDetails entry={entry} />;
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
