import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut } from "lucide-react";

interface RunningCreation {
  id: number;
  university: string;
  date: string;
  time: string;
  location: string;
  capacity: string;
  distance: string;
  estimatedTime: string;
  kakaoLink: string;
  createdAt: string;
}

interface Participant {
  id: number;
  runningId: number;
  name: string;
  email: string;
  department: string;
  studentId: string;
  phone: string;
  createdAt: string;
}

interface AdvertiserRequest {
  id: number;
  companyName: string;
  representativeName: string;
  phone: string;
  email: string;
  createdAt: string;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const mockRunningCreations: RunningCreation[] = [
    {
      id: 1,
      university: "서울대학교",
      date: "2025-10-10",
      time: "18:00",
      location: "관악캠퍼스 정문 앞",
      capacity: "5",
      distance: "5km",
      estimatedTime: "30분",
      kakaoLink: "https://open.kakao.com/example1",
      createdAt: "2025-10-05 14:30"
    },
    {
      id: 2,
      university: "연세대학교",
      date: "2025-10-12",
      time: "17:30",
      location: "백양로 입구",
      capacity: "8",
      distance: "3km",
      estimatedTime: "20분",
      kakaoLink: "https://open.kakao.com/example2",
      createdAt: "2025-10-05 15:20"
    },
  ];

  const mockParticipants: Participant[] = [
    {
      id: 1,
      runningId: 1,
      name: "김철수",
      email: "chulsoo@snu.ac.kr",
      department: "컴퓨터공학과",
      studentId: "2021123456",
      phone: "010-1234-5678",
      createdAt: "2025-10-05 16:00"
    },
    {
      id: 2,
      runningId: 1,
      name: "이영희",
      email: "younghee@snu.ac.kr",
      department: "경영학과",
      studentId: "2020987654",
      phone: "010-9876-5432",
      createdAt: "2025-10-05 17:30"
    },
  ];

  const mockAdvertisers: AdvertiserRequest[] = [
    {
      id: 1,
      companyName: "(주)헬스케어",
      representativeName: "박대표",
      phone: "02-1234-5678",
      email: "contact@healthcare.com",
      createdAt: "2025-10-04 10:00"
    },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("아이디 또는 비밀번호가 올바르지 않습니다");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setLocation("/");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-center">관리자 로그인</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="아이디"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  data-testid="input-admin-username"
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="비밀번호"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  data-testid="input-admin-password"
                />
              </div>
              {error && (
                <p className="text-sm text-destructive" data-testid="text-login-error">{error}</p>
              )}
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                로그인
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">캠퍼스러너 관리자</h1>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="h-4 w-4 mr-2" />
            로그아웃
          </Button>
        </div>

        <Tabs defaultValue="running" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="running" data-testid="tab-running">러닝 개설 ({mockRunningCreations.length})</TabsTrigger>
            <TabsTrigger value="participants" data-testid="tab-participants">참여 신청 ({mockParticipants.length})</TabsTrigger>
            <TabsTrigger value="advertisers" data-testid="tab-advertisers">광고 신청 ({mockAdvertisers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="running" className="space-y-4">
            {mockRunningCreations.map((running) => (
              <Card key={running.id}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span data-testid={`text-running-title-${running.id}`}>
                      {running.university} - {running.date} {running.time}
                    </span>
                    <span className="text-sm text-muted-foreground font-normal">
                      {running.createdAt}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">장소</p>
                    <p className="font-medium">{running.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">모집 인원</p>
                    <p className="font-medium">{running.capacity}명</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">거리</p>
                    <p className="font-medium">{running.distance}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">예상 시간</p>
                    <p className="font-medium">{running.estimatedTime}</p>
                  </div>
                  <div className="col-span-2 md:col-span-4">
                    <p className="text-muted-foreground">카카오톡 링크</p>
                    <p className="font-medium break-all">{running.kakaoLink}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="participants" className="space-y-4">
            {mockParticipants.map((participant) => (
              <Card key={participant.id}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span data-testid={`text-participant-name-${participant.id}`}>
                      {participant.name}
                    </span>
                    <span className="text-sm text-muted-foreground font-normal">
                      {participant.createdAt}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">이메일</p>
                    <p className="font-medium">{participant.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">학과</p>
                    <p className="font-medium">{participant.department}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">학번</p>
                    <p className="font-medium">{participant.studentId}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">전화번호</p>
                    <p className="font-medium">{participant.phone}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="advertisers" className="space-y-4">
            {mockAdvertisers.map((advertiser) => (
              <Card key={advertiser.id}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span data-testid={`text-advertiser-company-${advertiser.id}`}>
                      {advertiser.companyName}
                    </span>
                    <span className="text-sm text-muted-foreground font-normal">
                      {advertiser.createdAt}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">대표자명</p>
                    <p className="font-medium">{advertiser.representativeName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">전화번호</p>
                    <p className="font-medium">{advertiser.phone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">이메일</p>
                    <p className="font-medium">{advertiser.email}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
