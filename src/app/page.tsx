import TaskBoard from '@/components/TaskBoard';

export default async function Home() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/tasks`, {
    cache: "no-store"
  });

  const tasks = await res.json();

  return (
    <div className="py-32 px-32">
      <TaskBoard initialTasks={tasks} />
    </div>
  );
}
