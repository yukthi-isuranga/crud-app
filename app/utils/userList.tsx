'use client';
import { useEffect, useState } from 'react';
import { DialogForm } from '../userDetails/page';
import { AlertDialogDelete } from './alertDialog';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserList() {
  const [OpenDialog, setOpenDialog] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [users, setusers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User>();

  useEffect(() => {
    async function getUsers() {
      const res = await fetch('http://localhost:3000/api/user', {
        method: 'GET',
      });
      const users: User[] = await res.json();
      setusers(users);
    }
    getUsers();
  }, []);

  return (
    <div className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Users
      </h2>

      <ul className="space-y-3">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex items-center justify-between rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-black"
          >
            <div>
              <p className="font-medium text-zinc-800 dark:text-zinc-200">
                {user.name}
              </p>
              <p className="text-sm text-zinc-500">{user.email}</p>
            </div>

            <div className="flex gap-2">
              <button
                className="rounded-md border border-blue-600 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
                onClick={() => {
                  setSelectedUser({
                    email: user.email,
                    name: user.name,
                    id: user.id,
                  });
                  setOpenDialog(true);
                }}
              >
                Edit
              </button>

              <button
                className="rounded-md border border-red-600 px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                onClick={() => {
                  setSelectedUser({
                    email: user.email,
                    name: user.name,
                    id: user.id,
                  });
                  setOpenDelete(true);
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      {selectedUser && (
        <DialogForm
          key={`edit-${selectedUser.id}`}
          open={OpenDialog}
          onOpenChange={setOpenDialog}
          name={selectedUser.name}
          email={selectedUser.email}
          id={selectedUser.id}
        />
      )}
      {selectedUser && (
        <AlertDialogDelete
          key={`delete-${selectedUser.id}`}
          email={selectedUser.email}
          id={selectedUser.id}
          name={selectedUser.name}
          open={openDelete}
          onOpenDelete={setOpenDelete}
        />
      )}
    </div>
  );
}
