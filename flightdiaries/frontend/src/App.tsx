import { useEffect, useState } from "react";
import Diary from "./components/Diary";
import diaryService from "./services/diaryService";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import DiaryForm from "./components/DiaryForm";
import { getErrorMessage } from "./utils";
import Notification from "./components/Notification";

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then((data) => {
      setDiaries(data);
    });
  }, []);

  const addDiary = (entry: NewDiaryEntry) => {
    diaryService
      .create(entry)
      .then((added) => {
        setDiaries(diaries.concat(added));
      })
      .catch((error: unknown) => {
        setErrorMessage(getErrorMessage(error));
        setTimeout(() => setErrorMessage(null), 5000);
      });
  };

  return (
    <div>
      <Notification message={errorMessage} />
      <DiaryForm onSubmit={addDiary} />
      <h2>Diary entries</h2>
      {diaries.map((diary) => (
        <Diary key={diary.id} diary={diary} />
      ))}
    </div>
  );
};

export default App;
