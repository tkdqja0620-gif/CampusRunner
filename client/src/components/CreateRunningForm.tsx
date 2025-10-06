import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const createRunningSchema = z.object({
  creatorName: z.string().min(1, "이름을 입력해주세요"),
  creatorEmail: z.string().email("유효한 이메일을 입력해주세요"),
  creatorDepartment: z.string().min(1, "학과를 입력해주세요"),
  creatorStudentId: z.string().min(1, "학번을 입력해주세요"),
  creatorPhone: z.string().min(1, "전화번호를 입력해주세요"),
  university: z.string().min(1, "대학명을 입력해주세요"),
  date: z.string().min(1, "날짜를 선택해주세요"),
  time: z.string().min(1, "시간을 입력해주세요"),
  location: z.string().min(1, "출발 장소를 입력해주세요"),
  capacity: z.string().min(1, "모집 인원을 입력해주세요"),
  distance: z.string().min(1, "예상 거리를 입력해주세요"),
  estimatedTime: z.string().min(1, "예상 시간을 입력해주세요"),
  kakaoLink: z.string().url("유효한 URL을 입력해주세요").min(1, "카카오톡 오픈채팅방 링크를 입력해주세요"),
});

type CreateRunningFormData = z.infer<typeof createRunningSchema>;

interface CreateRunningFormProps {
  onSubmit: (data: CreateRunningFormData) => void;
  isPending?: boolean;
}

export default function CreateRunningForm({ onSubmit, isPending = false }: CreateRunningFormProps) {
  const form = useForm<CreateRunningFormData>({
    resolver: zodResolver(createRunningSchema),
    defaultValues: {
      creatorName: "",
      creatorEmail: "",
      creatorDepartment: "",
      creatorStudentId: "",
      creatorPhone: "",
      university: "",
      date: "",
      time: "",
      location: "",
      capacity: "",
      distance: "",
      estimatedTime: "",
      kakaoLink: "",
    },
  });

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">러닝 개설하기</CardTitle>
        <CardDescription>
          함께 달릴 러닝 메이트를 모집해보세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-4 pb-4 border-b">
              <h3 className="font-semibold text-sm text-muted-foreground">개설자 정보</h3>
              
              <FormField
                control={form.control}
                name="creatorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이름</FormLabel>
                    <FormControl>
                      <Input placeholder="홍길동" {...field} data-testid="input-creator-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="creatorEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="example@university.ac.kr" {...field} data-testid="input-creator-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="creatorDepartment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학과</FormLabel>
                      <FormControl>
                        <Input placeholder="컴퓨터공학과" {...field} data-testid="input-creator-department" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="creatorStudentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학번</FormLabel>
                      <FormControl>
                        <Input placeholder="2021123456" {...field} data-testid="input-creator-student-id" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="creatorPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>전화번호</FormLabel>
                    <FormControl>
                      <Input placeholder="010-1234-5678" {...field} data-testid="input-creator-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-muted-foreground">러닝 정보</h3>
              
              <FormField
                control={form.control}
                name="university"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>대학명</FormLabel>
                    <FormControl>
                      <Input placeholder="예: 서울대학교" {...field} data-testid="input-university" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>러닝 날짜</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} data-testid="input-date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>시작 시간</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} data-testid="input-time" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>출발 장소</FormLabel>
                    <FormControl>
                      <Input placeholder="예: 정문 앞 분수대" {...field} data-testid="input-location" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="capacity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>모집 인원</FormLabel>
                    <FormControl>
                      <Input type="number" min="2" placeholder="예: 5" {...field} data-testid="input-capacity" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="distance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>예상 거리</FormLabel>
                      <FormControl>
                        <Input placeholder="예: 5km" {...field} data-testid="input-distance" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="estimatedTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>예상 시간</FormLabel>
                      <FormControl>
                        <Input placeholder="예: 30분" {...field} data-testid="input-estimated-time" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="kakaoLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>카카오톡 오픈채팅방 링크</FormLabel>
                    <FormControl>
                      <Input placeholder="https://open.kakao.com/..." {...field} data-testid="input-kakao-link" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={isPending} data-testid="button-submit-create">
              {isPending ? "등록 중..." : "러닝 개설하기"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
