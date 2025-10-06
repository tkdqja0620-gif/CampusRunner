import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onCreateClick: () => void;
  onBrowseClick: () => void;
}

export default function HeroSection({ onCreateClick, onBrowseClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-chart-2 to-primary opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          혼자 달리기 지루하다면?<br />
          <span className="text-chart-2">캠퍼스러너</span>와 함께!
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto font-medium">
          우리 학교 친구들과 함께 뛰어요<br />
          새로운 루틴, 새로운 친구들이 기다리고 있어요
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 h-auto bg-white text-primary hover:bg-white/90 border-2 border-white"
            onClick={onCreateClick}
            data-testid="button-create-running"
          >
            러닝 개설하기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white/20"
            onClick={onBrowseClick}
            data-testid="button-browse-running"
          >
            러닝 찾아보기
          </Button>
        </div>
        
        <div className="text-white/80 text-sm">
          <p className="font-medium">전국 <span className="text-chart-2 font-bold text-lg">42개 대학</span>에서 <span className="text-chart-2 font-bold text-lg">1,247명</span>의 러너가 함께하고 있어요</p>
        </div>
      </div>
    </section>
  );
}
