import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { data: runnings = [] } = useQuery<any[]>({
    queryKey: ['/api/admin/runnings'],
    enabled: isLoggedIn,
  });

  const { data: participants = [] } = useQuery<any[]>({
    queryKey: ['/api/admin/participants'],
    enabled: isLoggedIn,
  });

  const { data: advertisers = [] } = useQuery<any[]>({
    queryKey: ['/api/admin/advertisers'],
    enabled: isLoggedIn,
  });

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

  const getRunningById = (id: number) => {
    return runnings.find((r: any) => r.id === id);
  };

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
            <TabsTrigger value="running" data-testid="tab-running">러닝 개설 ({runnings.length})</TabsTrigger>
            <TabsTrigger value="participants" data-testid="tab-participants">참여 신청 ({participants.length})</TabsTrigger>
            <TabsTrigger value="advertisers" data-testid="tab-advertisers">광고 신청 ({advertisers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="running" className="space-y-4">
            {runnings.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  아직 개설된 러닝이 없습니다
                </CardContent>
              </Card>
            ) : (
              runnings.map((running: any) => (
                <Card key={running.id}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span data-testid={`text-running-title-${running.id}`}>
                        {running.university} - {running.date} {running.time}
                      </span>
                      <span className="text-sm text-muted-foreground font-normal">
                        {format(new Date(running.createdAt), 'yyyy-MM-dd HH:mm', { locale: ko })}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-b pb-4">
                      <h4 className="font-semibold text-sm text-muted-foreground mb-3">개설자 정보</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">이름</p>
                          <p className="font-medium">{running.creatorName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">이메일</p>
                          <p className="font-medium break-all">{running.creatorEmail}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">학과</p>
                          <p className="font-medium">{running.creatorDepartment}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">학번</p>
                          <p className="font-medium">{running.creatorStudentId}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">전화번호</p>
                          <p className="font-medium">{running.creatorPhone}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-3">러닝 정보</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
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
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="participants" className="space-y-4">
            {participants.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  아직 참여 신청이 없습니다
                </CardContent>
              </Card>
            ) : (
              participants.map((participant: any) => {
                const running = getRunningById(participant.runningId);
                return (
                  <Card key={participant.id}>
                    <CardHeader>
                      <CardTitle className="text-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span data-testid={`text-participant-name-${participant.id}`}>
                          {participant.name}
                        </span>
                        <div className="flex flex-col sm:items-end gap-1">
                          {running && (
                            <span className="text-sm text-primary font-medium">
                              {running.university} - {running.date} {running.time}
                            </span>
                          )}
                          <span className="text-sm text-muted-foreground font-normal">
                            {format(new Date(participant.createdAt), 'yyyy-MM-dd HH:mm', { locale: ko })}
                          </span>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">이메일</p>
                        <p className="font-medium break-all">{participant.email}</p>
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
                );
              })
            )}
          </TabsContent>

          <TabsContent value="advertisers" className="space-y-4">
            {advertisers.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  아직 광고 신청이 없습니다
                </CardContent>
              </Card>
            ) : (
              advertisers.map((advertiser: any) => (
                <Card key={advertiser.id}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span data-testid={`text-advertiser-company-${advertiser.id}`}>
                        {advertiser.companyName}
                      </span>
                      <span className="text-sm text-muted-foreground font-normal">
                        {format(new Date(advertiser.createdAt), 'yyyy-MM-dd HH:mm', { locale: ko })}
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
                      <p className="font-medium break-all">{advertiser.email}</p>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
