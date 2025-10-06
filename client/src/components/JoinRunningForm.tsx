import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const joinRunningSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("유효한 이메일을 입력해주세요"),
  department: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
});

type JoinRunningFormData = z.infer<typeof joinRunningSchema>;

interface JoinRunningFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: JoinRunningFormData) => void;
  isPending?: boolean;
  runningTitle?: string;
}

export default function JoinRunningForm({ 
  open, 
  onOpenChange, 
  onSubmit, 
  isPending = false,
  runningTitle 
}: JoinRunningFormProps) {
  const form = useForm<JoinRunningFormData>({
    resolver: zodResolver(joinRunningSchema),
    defaultValues: {
      name: "",
      email: "",
      department: "",
      studentId: "",
      phone: "",
    },
  });

  const handleSubmit = (data: JoinRunningFormData) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>러닝 참여 신청</DialogTitle>
          <DialogDescription>
            {runningTitle || "참여 정보를 입력해주세요"}
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이름</FormLabel>
                  <FormControl>
                    <Input placeholder="홍길동" {...field} data-testid="input-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이메일</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="example@university.ac.kr" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>학과</FormLabel>
                  <FormControl>
                    <Input placeholder="컴퓨터공학과" {...field} data-testid="input-department" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="studentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>학번</FormLabel>
                  <FormControl>
                    <Input placeholder="2021123456" {...field} data-testid="input-student-id" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>전화번호</FormLabel>
                  <FormControl>
                    <Input placeholder="010-1234-5678" {...field} data-testid="input-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={isPending} data-testid="button-submit-join">
              {isPending ? "신청 중..." : "참여 신청하기"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
