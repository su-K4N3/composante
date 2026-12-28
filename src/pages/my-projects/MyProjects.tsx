import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { useEffect, useState } from "react";

const MyProjects = () => {
  const [count, setCount] = useState<number>(() => {
    const rawValue = localStorage.getItem("latestCount");
    return rawValue ? Number(rawValue) : 0;
  });
  const [goalCount, setGoalCount] = useState(() => {
    const rawValue = localStorage.getItem("latestGoalCount");
    return rawValue ? Number(rawValue) : 0;
  });
  const [goalInput, setGoalInput] = useState("");
  const [donePercentage, setDonePercentage] = useState(0);

  useEffect(() => {
    localStorage.setItem("latestCount", count.toString());
    setDonePercentage((count / goalCount) * 100);
  }, [count]);

  const handleCount = (newCount: number) => {
    setCount(count + newCount);
  };

  const handleGoalCount = (goal: number) => {
    setGoalCount(goal);
    localStorage.setItem("latestGoalCount", goalInput);
  };

  return (
    <div className="flex flex-col h-screen w-full justify-center items-center gap-3">
      <div>
        <label className="text-2xl font-bold">PUSHUP COUNTER</label>
      </div>

      <div className="flex gap-3 ">
        <label>Goal: </label>
        <input
          className="border border-black px-2 text-center"
          defaultValue={goalCount}
          onChange={(e) => {
            setGoalInput(e.target.value);
          }}
        />
        <button
          className="bg-black p-2 text-white hover:bg-gray-700"
          onClick={() => {
            handleGoalCount(Number(goalInput));
          }}
        >
          SET
        </button>
      </div>

      <div className="h-auto w-auto">
        <label>Count: {count}</label>
      </div>

      <div>
        <button
          className="bg-black p-2 text-white hover:bg-gray-700"
          onClick={() => {
            handleCount(10);
          }}
        >
          +10
        </button>
      </div>

      <Progress
        value={Math.min(donePercentage, 100)}
        className="w-full max-w-sm"
      >
        <ProgressLabel>Pushup progress</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
};
export default MyProjects;
