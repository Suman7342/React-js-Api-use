import React, { useContext } from 'react'
import { PostDataContext } from '../Context/PostDataContext';
// path sahi rakho

const Navi = () => {
  const { user, setUser } = useContext(PostDataContext);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2>Navi Component</h2>
      <p>{user.name} - {user.age}</p>

      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
        Increase Age
      </button>
    </div>
  );
};

export default Navi;
