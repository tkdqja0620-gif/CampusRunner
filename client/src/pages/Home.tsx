import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import WhyRunTogether from "@/components/WhyRunTogether";
import AdvertiserSection from "@/components/AdvertiserSection";
import RunningEventCard, { type RunningEvent } from "@/components/RunningEventCard";
import CreateRunningForm from "@/components/CreateRunningForm";
import JoinRunningForm from "@/components/JoinRunningForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { X } from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<RunningEvent | null>(null);
  const [showKakaoLink, setShowKakaoLink] = useState(false);
  const [kakaoLink, setKakaoLink] = useState("");

  const mockEvents: RunningEvent[] = [
    {
      id: 1,
      university: "서울대학교",
      date: new Date(2025, 9, 10),
      time: "18:00",
      location: "관악캠퍼스 정문 앞",
      capacity: 5,
      currentParticipants: 2,
      distance: "5km",
      estimatedTime: "30분",
      kakaoLink: "https://open.kakao.com/example1"
    },
    {
      id: 2,
      university: "연세대학교",
      date: new Date(2025, 9, 12),
      time: "17:30",
      location: "백양로 입구",
      capacity: 8,
      currentParticipants: 6,
      distance: "3km",
      estimatedTime: "20분",
      kakaoLink: "https://open.kakao.com/example2"
    },
    {
      id: 3,
      university: "고려대학교",
      date: new Date(2025, 9, 15),
      time: "19:00",
      location: "중앙광장",
      capacity: 6,
      currentParticipants: 6,
      distance: "7km",
      estimatedTime: "40분",
      kakaoLink: "https://open.kakao.com/example3"
    },
  ];

  const handleCreateRunning = (data: any) => {
    console.log('Creating running:', data);
    toast({
      title: "러닝이 개설되었습니다!",
      description: "다른 학생들이 곧 참여할 거예요",
    });
    setShowCreateForm(false);
  };

  const handleJoinRunning = (event: RunningEvent) => {
    setSelectedEvent(event);
    setShowJoinForm(true);
  };

  const handleJoinSubmit = (data: any) => {
    console.log('Joining running:', data);
    setShowJoinForm(false);
    setKakaoLink(selectedEvent?.kakaoLink || "");
    setShowKakaoLink(true);
  };

  const handleAdvertiserSubmit = (data: any) => {
    console.log('Advertiser application:', data);
    toast({
      title: "광고 신청이 접수되었습니다!",
      description: "담당자가 곧 연락드릴게요",
    });
  };

  const scrollToRunnings = () => {
    document.getElementById('running-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <HeroSection 
        onCreateClick={() => setShowCreateForm(true)}
        onBrowseClick={scrollToRunnings}
      />
      
      <section id="running-list" className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              다가오는 러닝
            </h2>
            <p className="text-lg text-muted-foreground">
              지금 참여 가능한 러닝을 확인하세요
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockEvents.map((event) => (
              <RunningEventCard 
                key={event.id}
                event={event}
                onJoinClick={handleJoinRunning}
              />
            ))}
          </div>
          
          {mockEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">아직 예정된 러닝이 없어요</p>
              <Button onClick={() => setShowCreateForm(true)}>
                첫 러닝 개설하기
              </Button>
            </div>
          )}
        </div>
      </section>
      
      <WhyRunTogether />
      
      <AdvertiserSection onSubmit={handleAdvertiserSubmit} />
      
      <Dialog open={showCreateForm} onOpenChange={setShowCreateForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4"
              onClick={() => setShowCreateForm(false)}
              data-testid="button-close-create"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          <CreateRunningForm onSubmit={handleCreateRunning} />
        </DialogContent>
      </Dialog>
      
      <JoinRunningForm 
        open={showJoinForm}
        onOpenChange={setShowJoinForm}
        onSubmit={handleJoinSubmit}
        runningTitle={selectedEvent ? `${selectedEvent.university} ${selectedEvent.date.toLocaleDateString('ko-KR')} ${selectedEvent.time} 러닝` : undefined}
      />
      
      <Dialog open={showKakaoLink} onOpenChange={setShowKakaoLink}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>참여 신청 완료!</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              아래 오픈채팅방으로 입장해주세요
            </p>
            <div className="p-4 bg-muted rounded-lg">
              <a 
                href={kakaoLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline break-all"
                data-testid="link-kakao"
              >
                {kakaoLink}
              </a>
            </div>
            <Button 
              className="w-full" 
              onClick={() => setShowKakaoLink(false)}
              data-testid="button-close-kakao"
            >
              확인
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
