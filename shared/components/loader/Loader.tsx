import { Spinner } from '@heroui/spinner';
import React from 'react';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm">
      <Spinner />
    </div>
  );
}