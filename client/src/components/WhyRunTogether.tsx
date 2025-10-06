import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, TrendingUp, Map } from "lucide-react";

export default function WhyRunTogether() {
  const benefits = [
    {
      icon: Heart,
      title: "혼자보다 재미있게",
      description: "같이 뛰면 지루할 틈이 없어요. 수다 떨다 보면 어느새 완주!"
    },
    {
      icon: TrendingUp,
      title: "규칙적인 루틴 형성",
      description: "약속이 있으면 더 잘 지켜지죠. 건강한 습관을 만들어요"
    },
    {
      icon: Users,
      title: "새로운 친구들과",
      description: "같은 관심사를 가진 학우들을 만나는 특별한 기회"
    },
    {
      icon: Map,
      title: "캠퍼스 곳곳 탐험",
      description: "몰랐던 캠퍼스 명소들을 발견하는 재미도 쏠쏠"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            왜 같이 달려야 할까요?
          </h2>
          <p className="text-lg text-muted-foreground">
            캠퍼스러너와 함께하면 러닝이 더 즐거워져요
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="hover-elevate">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2" data-testid={`text-benefit-title-${index}`}>
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-benefit-desc-${index}`}>
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <Card className="inline-block bg-primary/5 border-primary/20">
            <CardContent className="py-6 px-8">
              <p className="text-sm text-muted-foreground mb-2">지금까지</p>
              <p className="text-2xl font-bold text-primary">3,420회</p>
              <p className="text-sm text-muted-foreground mt-1">의 러닝이 완주되었어요</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
