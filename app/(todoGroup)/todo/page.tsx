'use client';
import ToDO from '@/app/components/ToDo';

const MOCK_DATA = [
  { id: 1, label: 'Review project requirements', completed: false },
  { id: 2, label: 'Install Tailwind CSS', completed: true },
  { id: 3, label: 'Set up database schema', completed: false },
  { id: 4, label: 'Design login page mockup', completed: true },
  { id: 5, label: 'Refactor API routes', completed: false },
  { id: 6, label: 'Deploy to staging environment', completed: false },
];
const getToDoData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return MOCK_DATA;
};

export default async function TODO() {
  const ToDoData = await getToDoData();
  return (
    <>
      <ToDO initialTask={ToDoData} />
    </>
  );
}
