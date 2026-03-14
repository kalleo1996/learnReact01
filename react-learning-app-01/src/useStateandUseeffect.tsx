import { useState } from "react";

         function Button2() {
   const [count, setCount] = useState(0);

   return (  
    <div>
     <button onClick={() => setCount((count) => count + 1)}>
       increment count {count}
     </button>
     <button onClick={() => setCount((count) => count - 1)}>
       decrement count {count}
     </button>
     </div>
  

   )
         }

         export default Button2;