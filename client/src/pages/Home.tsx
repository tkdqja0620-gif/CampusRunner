import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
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

  const { data: runnings = [], isLoading } = useQuery<any[]>({
    queryKey: ['/api/runnings'],
  });

  const createRunningMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/runnings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          capacity: parseInt(data.capacity),
        }),
      });
      if (!response.ok) throw new Error('Failed to create running');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/runnings'] });
      toast({
        title: "러닝이 개설되었습니다!",
        description: "다른 학생들이 곧 참여할 거예요",
      });
      setShowCreateForm(false);
    },
    onError: () => {
      toast({
        title: "오류가 발생했습니다",
        description: "다시 시도해주세요",
        variant: "destructive",
      });
    },
  });

  const joinRunningMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/participants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to join running');
      }
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/runnings'] });
      setShowJoinForm(false);
      setKakaoLink(data.kakaoLink);
      setShowKakaoLink(true);
    },
    onError: (error: any) => {
      toast({
        title: "참여 신청 실패",
        description: error.message || "다시 시도해주세요",
        variant: "destructive",
      });
    },
  });

  const advertiserMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/advertisers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to submit advertiser request');
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "광고 신청이 접수되었습니다!",
        description: "담당자가 곧 연락드릴게요",
      });
    },
    onError: () => {
      toast({
        title: "오류가 발생했습니다",
        description: "다시 시도해주세요",
        variant: "destructive",
      });
    },
  });

  const handleCreateRunning = (data: any) => {
    createRunningMutation.mutate(data);
  };

  const handleJoinRunning = (event: RunningEvent) => {
    setSelectedEvent(event);
    setShowJoinForm(true);
  };

  const handleJoinSubmit = (data: any) => {
    if (!selectedEvent) return;
    joinRunningMutation.mutate({
      ...data,
      runningId: selectedEvent.id,
    });
  };

  const handleAdvertiserSubmit = (data: any) => {
    advertiserMutation.mutate(data);
  };

  const scrollToRunnings = () => {
    document.getElementById('running-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  const events: RunningEvent[] = runnings.map((r: any) => ({
    id: r.id,
    university: r.university,
    date: new Date(r.date),
    time: r.time,
    location: r.location,
    capacity: r.capacity,
    currentParticipants: r.currentParticipants,
    distance: r.distance,
    estimatedTime: r.estimatedTime,
    kakaoLink: r.kakaoLink,
  }));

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
          
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">로딩 중...</p>
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <RunningEventCard 
                  key={event.id}
                  event={event}
                  onJoinClick={handleJoinRunning}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">아직 예정된 러닝이 없어요</p>
              <Button onClick={() => setShowCreateForm(true)} data-testid="button-create-first">
                첫 러닝 개설하기
              </Button>
            </div>
          )}
        </div>
      </section>
      
      <WhyRunTogether />
      
      <AdvertiserSection onSubmit={handleAdvertiserSubmit} isPending={advertiserMutation.isPending} />
      
      <footer className="py-8 px-4 bg-card/50 border-t">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground space-y-2">
          <p>사업자명: 캠퍼스러너 | 개인정보책임자: 김상범</p>
          <p>주소: 성북구 정릉로 77 국민대학교 경영관</p>
        </div>
      </footer>
      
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
          <CreateRunningForm 
            onSubmit={handleCreateRunning} 
            isPending={createRunningMutation.isPending}
          />
        </DialogContent>
      </Dialog>
      
      <JoinRunningForm 
        open={showJoinForm}
        onOpenChange={setShowJoinForm}
        onSubmit={handleJoinSubmit}
        isPending={joinRunningMutation.isPending}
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
