import type { DiaryEntry } from "../types";

interface DiaryProps {
  diary: DiaryEntry;
}

const Diary = ({ diary }: DiaryProps) => {
  return (
    <div>
      <h3>{diary.date}</h3>
      <p>
        visibility: {diary.visibility}
        <br />
        weather: {diary.weather}
      </p>
    </div>
  );
};

export default Diary;
