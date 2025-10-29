"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Button({title}: {title: string}) {
    const [state, setState] = useState(0);
    const [user, setUser] = useState<User[] | null>(null);

    useEffect(() => {
      console.log("Button rendered")
      const fetchUser = async () => {
        const response = await fetch("/api/user");
        const data = await response.json();
        setUser(data);
      };

      fetchUser();

      return () => {
        console.log("Button unmounted")
      }

    }, [])

  return (
    <>
    <button onClick={() => setState(state + 1)}>
        {title} - {state}
    </button>
    {user && user.map((u) => (

        <div key={u.id}>
            <p>ID : {u.id}</p>
            <p>Nom : {u.name}</p>
            <p>Email : {u.email}</p>
        </div>
    )) }
    </>
    )
}