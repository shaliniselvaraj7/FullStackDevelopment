import React, { useState } from "react";

function StateExample2() {
  const [data, setData] = useState({
    name: "Arun",
    age: 23,
    course: "ECE",
  });

  const handleUpdateObj = () => {
    setData({
      ...data,
      name: "Test",
    });
  };

  return (
    <div>
      State example foe object
      <p>{data.name}</p>
      <p>{data.age}</p>
      <p>{data.course}</p>
      <button onClick={handleUpdateObj}>click to update object</button>
    </div>
  );
}

export default StateExample2;
