import { useState, useEffect } from "react";

import ProductCard from "../ProductCard";
import SkillTag from "../SkillTag";
import Stopwatch from "../Stopwatch";
import UserCard from "../UserCard";

import "./App.css";

function App() {

  const products = [
    { id: 1, name: "Mechanical Keyboard", price: 3499, inStock: true },
    { id: 2, name: "Wireless Mouse", price: 1299, inStock: false },
    { id: 3, name: "USB-C Hub", price: 1899, inStock: true },
    { id: 4, name: "Laptop Stand", price: 999, inStock: false },
  ];

  const [skills, setSkills] = useState([
    "HTML",
    "CSS",
    "JavaScript"
  ]);

  const [newSkill, setNewSkill] = useState("");
  function handleAddSkill() {

    if (newSkill.trim() === "") {
      return;
    }

    setSkills([...skills, newSkill.trim()]);

    setNewSkill("");
  }

  function handleRemoveSkill(skillToRemove) {

    setSkills(
      skills.filter((skill) => skill !== skillToRemove)
    );

  }


  const [count, setCount] = useState(0);

  const [userName, setUserName] = useState("");

  useEffect(() => {

    document.title = `Clicks: ${count}`;

    console.log("Count effect executed:", count);

  }, [count]);

  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    const controller = new AbortController();

    async function fetchUsers() {

      try {

        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {

        if (err.name !== "AbortError") {
          setError("Unable to load users. Please try again.");
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    fetchUsers();

    return () => controller.abort();

  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>React Practice Exercises</h1>
      <section>
        <h2>Exercise 1: Product Catalog</h2>
        <div className="product-container">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              inStock={product.inStock}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Exercise 2: Skill Tag Manager</h2>
        <div className="skill-input">
          <input
            type="text"
            placeholder="Enter a skill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
          />
          <button onClick={handleAddSkill}>
            Add Skill
          </button>
        </div>
        <div className="skill-container">
          {skills.map((skill, index) => (
            <SkillTag
              key={`${skill}-${index}`}
              skill={skill}
              onRemove={handleRemoveSkill}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Exercise 3: Live Page Title & Greeting</h2>
        <div className="counter">
          <h3>Clicks: {count}</h3>
          <button onClick={() => setCount(count + 1)}>
            +1
          </button>
          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>

        <div className="name-input">
          <input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <h3>
            Hello, {userName || "Guest"}!
          </h3>
        </div>
      </section>

      <section>
        <h2>Exercise 4: Stopwatch</h2>
        <Stopwatch />
      </section>

      <section>

        <h2>Exercise 5: Live User Directory</h2>

        <input
          type="text"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : filteredUsers.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="user-container">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                name={user.name}
                email={user.email}
                city={user.address.city}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;