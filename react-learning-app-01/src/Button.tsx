import { useState , useEffect } from "react";

function Button({ countToDisplay, name }: { countToDisplay: (count: number) => void; name?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    countToDisplay(count);
  }, [count]);

  return (
    <button onClick={() => setCount((count) => count + 1)}>
      {name} click me
    </button>
  );
}

export default Button;