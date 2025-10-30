'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const NotFound = (): JSX.Element => {
  const router = useRouter();

  useEffect(() => {
    router.push('/not-found');
  }, [router]);

  return <div></div>;
};

export default NotFound;
