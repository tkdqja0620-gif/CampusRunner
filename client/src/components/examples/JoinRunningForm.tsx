import { useState } from 'react';
import JoinRunningForm from '../JoinRunningForm';
import { Button } from '@/components/ui/button';

export default function JoinRunningFormExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <div>
      <Button onClick={() => setOpen(true)}>참여 신청 폼 열기</Button>
      <JoinRunningForm 
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log('Join form submitted:', data)}
        runningTitle="서울대학교 10월 10일 18:00 러닝"
      />
    </div>
  );
}
