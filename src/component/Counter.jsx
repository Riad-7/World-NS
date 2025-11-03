import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return <>
        <button onClick={() => {setCount(count + 1)}}>
            Count {count}
        </button>

        <button onClick={() => {setCount(0)}}>
            Reset
        </button>
    </>
}

export default Counter;