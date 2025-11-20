'use client';

const UserList = ({ userData }: any) => {
  return (
    <>
      <h1>Users</h1>
      {userData.map((u: any) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </>
  );
};

export default UserList;
