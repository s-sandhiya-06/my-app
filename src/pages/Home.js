import React from "react";
import Todo from "../components/Todo";

const Home = () => {
  return (
    <div className="container">
  <div className="card">
    <h1>Home Page</h1>
    <Todo />
  </div>
</div>
  );
};

export default Home;