"use server"

import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

import TaskBoard from '@/components/TaskBoard';
import { getTasks } from '@/lib/utils';

export default async function Home() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });

  return (
    <div className="py-32 px-32">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TaskBoard />
      </HydrationBoundary>
    </div>
  );
}
