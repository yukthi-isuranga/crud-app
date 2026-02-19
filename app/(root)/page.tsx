import UserForm from '../utils/form';
import UserList from '../utils/userList';
import ModelComponent from '../utils/model';

export default async function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans dark:bg-black">
      <main className="w-full max-w-5xl bg-gray-400 dark:bg-black py-16 px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {/* Left */}
          <UserForm />

          {/* Right */}
          <UserList />
        </div>
        {/* <ModelComponent /> */}
      </main>
    </div>
  );
}
