import RunningEventCard from '../RunningEventCard';

export default function RunningEventCardExample() {
  const mockEvent = {
    id: 1,
    university: "서울대학교",
    date: new Date(2025, 9, 10),
    time: "18:00",
    location: "관악캠퍼스 정문",
    capacity: 5,
    currentParticipants: 2,
    distance: "5km",
    estimatedTime: "30분",
    kakaoLink: "https://open.kakao.com/example"
  };
  
  return (
    <div className="max-w-sm">
      <RunningEventCard 
        event={mockEvent} 
        onJoinClick={(e) => console.log('Join clicked:', e)}
      />
    </div>
  );
}
