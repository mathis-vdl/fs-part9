import { useState, SyntheticEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";

import { Diagnosis, EntryWithoutId, HealthCheckRating } from "../../types";
import { assertNever } from "../../utils";

type EntryType = EntryWithoutId["type"];

const entryTypes: EntryType[] = [
  "HealthCheck",
  "Hospital",
  "OccupationalHealthcare",
];

const healthCheckRatingOptions = Object.entries(HealthCheckRating).map(
  ([label, value]) => ({
    label,
    value,
  }),
);

interface Props {
  diagnoses: Diagnosis[];
  onCancel: () => void;
  onSubmit: (values: EntryWithoutId) => Promise<void>;
  error?: string;
}

const AddEntryForm = ({ diagnoses, onCancel, onSubmit, error }: Props) => {
  const [type, setType] = useState<EntryType>("HealthCheck");

  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy,
  );

  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");

  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");

  const onTypeChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    const entryType = entryTypes.find((t) => t === value);
    if (entryType) {
      setType(entryType);
    }
  };

  const onHealthCheckRatingChange = (event: SelectChangeEvent<number>) => {
    const value = Number(event.target.value);
    const rating = Object.values(HealthCheckRating).find((r) => r === value);
    if (rating !== undefined) {
      setHealthCheckRating(rating);
    }
  };

  const onDiagnosisCodesChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setDiagnosisCodes(typeof value === "string" ? value.split(",") : value);
  };

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    const baseEntry = {
      description,
      date,
      specialist,
      diagnosisCodes,
    };

    switch (type) {
      case "HealthCheck":
        void onSubmit({
          ...baseEntry,
          type,
          healthCheckRating,
        });
        break;
      case "Hospital":
        void onSubmit({
          ...baseEntry,
          type,
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        });
        break;
      case "OccupationalHealthcare":
        void onSubmit({
          ...baseEntry,
          type,
          employerName,
          sickLeave:
            sickLeaveStart || sickLeaveEnd
              ? { startDate: sickLeaveStart, endDate: sickLeaveEnd }
              : undefined,
        });
        break;
      default:
        assertNever(type);
    }
  };

  return (
    <Box sx={{ border: "1px dashed", borderRadius: 2, padding: 2, marginY: 2 }}>
      <Typography variant="h6">New {type} entry</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <form onSubmit={addEntry}>
        <InputLabel sx={{ marginTop: 2 }}>Entry type</InputLabel>
        <Select
          fullWidth
          variant="standard"
          value={type}
          onChange={onTypeChange}
        >
          {entryTypes.map((t) => (
            <MenuItem key={t} value={t}>
              {t}
            </MenuItem>
          ))}
        </Select>

        <TextField
          label="Description"
          fullWidth
          variant="standard"
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
        <TextField
          label="Date"
          type="date"
          fullWidth
          variant="standard"
          slotProps={{ inputLabel: { shrink: true } }}
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
        <TextField
          label="Specialist"
          fullWidth
          variant="standard"
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
        />
        <InputLabel sx={{ marginTop: 2 }}>Diagnosis codes</InputLabel>
        <Select
          multiple
          fullWidth
          variant="standard"
          value={diagnosisCodes}
          onChange={onDiagnosisCodesChange}
        >
          {diagnoses.map((d) => (
            <MenuItem key={d.code} value={d.code}>
              {d.code} {d.name}
            </MenuItem>
          ))}
        </Select>

        {type === "HealthCheck" && (
          <>
            <InputLabel sx={{ marginTop: 2 }}>Healthcheck rating</InputLabel>
            <Select
              fullWidth
              variant="standard"
              value={healthCheckRating}
              onChange={onHealthCheckRatingChange}
            >
              {healthCheckRatingOptions.map((option) => (
                <MenuItem key={option.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </>
        )}

        {type === "Hospital" && (
          <>
            <TextField
              label="Discharge date"
              type="date"
              fullWidth
              variant="standard"
              slotProps={{ inputLabel: { shrink: true } }}
              value={dischargeDate}
              onChange={({ target }) => setDischargeDate(target.value)}
            />
            <TextField
              label="Discharge criteria"
              fullWidth
              variant="standard"
              value={dischargeCriteria}
              onChange={({ target }) => setDischargeCriteria(target.value)}
            />
          </>
        )}

        {type === "OccupationalHealthcare" && (
          <>
            <TextField
              label="Employer name"
              fullWidth
              variant="standard"
              value={employerName}
              onChange={({ target }) => setEmployerName(target.value)}
            />
            <TextField
              label="Sick leave start"
              type="date"
              fullWidth
              variant="standard"
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveStart}
              onChange={({ target }) => setSickLeaveStart(target.value)}
            />
            <TextField
              label="Sick leave end"
              type="date"
              fullWidth
              variant="standard"
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveEnd}
              onChange={({ target }) => setSickLeaveEnd(target.value)}
            />
          </>
        )}

        <Grid container justifyContent="space-between" sx={{ marginTop: 2 }}>
          <Grid size="auto">
            <Button
              color="error"
              variant="contained"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </Grid>
          <Grid size="auto">
            <Button type="submit" variant="contained">
              Add
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default AddEntryForm;
