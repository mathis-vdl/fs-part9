import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import TransgenderIcon from "@mui/icons-material/Transgender";

import { Diagnosis, EntryWithoutId, Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import EntryDetails from "./EntryDetails";
import AddEntryForm from "./AddEntryForm";
import { getErrorMessage } from "../../utils";

const GenderIcon = ({ gender }: { gender: Gender }) => {
  switch (gender) {
    case Gender.Male:
      return <MaleIcon />;
    case Gender.Female:
      return <FemaleIcon />;
    case Gender.Other:
      return <TransgenderIcon />;
  }
};

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [entryError, setEntryError] = useState<string>();

  useEffect(() => {
    if (!id) {
      return;
    }

    const fetchPatient = async () => {
      try {
        const data = await patientService.getById(id);
        setPatient(data);
      } catch {
        setError("Patient not found");
      }
    };
    void fetchPatient();
  }, [id]);

  const closeForm = (): void => {
    setFormOpen(false);
    setEntryError(undefined);
  };

  const submitNewEntry = async (values: EntryWithoutId) => {
    if (!patient) {
      return;
    }

    try {
      const entry = await patientService.addEntry(patient.id, values);
      setPatient({ ...patient, entries: patient.entries.concat(entry) });
      closeForm();
    } catch (e: unknown) {
      setEntryError(getErrorMessage(e));
    }
  };

  const diagnosisName = (code: string): string | undefined =>
    diagnoses.find((d) => d.code === code)?.name;

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (!patient) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ marginY: 2 }}>
        {patient.name} <GenderIcon gender={patient.gender} />
      </Typography>
      <Typography>ssn: {patient.ssn}</Typography>
      <Typography>occupation: {patient.occupation}</Typography>
      <Typography>date of birth: {patient.dateOfBirth}</Typography>

      {formOpen ? (
        <AddEntryForm
          diagnoses={diagnoses}
          onSubmit={submitNewEntry}
          onCancel={closeForm}
          error={entryError}
        />
      ) : (
        <Button
          variant="contained"
          sx={{ marginTop: 2 }}
          onClick={() => setFormOpen(true)}
        >
          Add new entry
        </Button>
      )}

      <Typography variant="h6" sx={{ marginTop: 3 }}>
        entries
      </Typography>
      {patient.entries.map((entry) => (
        <Box
          key={entry.id}
          sx={{ border: 1, borderRadius: 2, padding: 1, marginBottom: 2 }}
        >
          <EntryDetails entry={entry} />
          <Typography>
            <em>{entry.description}</em>
          </Typography>
          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map((code) => (
                <li key={code}>
                  {code} {diagnosisName(code)}
                </li>
              ))}
            </ul>
          )}
          <Typography>diagnose by {entry.specialist}</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default PatientPage;
