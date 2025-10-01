import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
  

    let clearInterval = setTimeout(() => {
      clearTimeout(clearInterval);
      setFiltered(
        users.filter((user) => {
          return user.name.toLowerCase().includes(search.toLowerCase());
        })
      );
    }, [5000]);
  }, [search, users]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>Fetching Data Error</p>;
  }
  return (
    <>
      <div className="flex flex-row gap-4 m-4">
        <label> Search</label>
        <input
          placeholder="Search Users"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered?.map((item) => {
        return (
          <div key={item.id}>
            <p>
              <span className="text-bold">{item.name}</span>
              {item.email}
            </p>
          </div>
        );
      })}
    </>
  );
}

export default App;
