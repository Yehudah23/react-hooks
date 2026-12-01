import React, { useEffect, useState } from "react";

const App = () => {
  const [yourState, setYourstate] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([])

  useEffect(() => {
    const timer = setInterval(() => {
      setYourstate((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [yourState]);

  useEffect(() => {
    setLoading(true);

    const fetchapi = async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${yourState}`);
      const data = await res.json();
      console.log(data);
      setResults(data)
      setLoading(false);
    };

    fetchapi();
  }, [yourState]);

  return (
    <div>
      App <br /> <br />
      {yourState} <br /> <br />
      <button onClick={() => setYourstate((prev) => prev =100 ?  1 : prev+1 )}>click me</button>
      <div>
        {loading ? (
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        ) : (
          "fetched"
        )}
      </div>
    </div>
  );
};

export default App;
