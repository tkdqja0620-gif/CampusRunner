import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone } from "lucide-react";

const advertiserSchema = z.object({
  companyName: z.string().min(1, "기업명을 입력해주세요"),
  representativeName: z.string().min(1, "대표자명을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  email: z.string().email("유효한 이메일을 입력해주세요"),
});

type AdvertiserFormData = z.infer<typeof advertiserSchema>;

interface AdvertiserSectionProps {
  onSubmit: (data: AdvertiserFormData) => void;
  isPending?: boolean;
}

export default function AdvertiserSection({ onSubmit, isPending = false }: AdvertiserSectionProps) {
  const form = useForm<AdvertiserFormData>({
    resolver: zodResolver(advertiserSchema),
    defaultValues: {
      companyName: "",
      representativeName: "",
      phone: "",
      email: "",
    },
  });

  const handleSubmit = (data: AdvertiserFormData) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Megaphone className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            '캠퍼스러너'는 건강한 대학 문화를<br />응원하는 기업과 함께합니다
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            대학생 타겟 마케팅의 새로운 기회
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {["높은 브랜드 인지도", "정확한 타겟팅", "합리적인 광고비"].map((point, index) => (
              <div key={index} className="inline-flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>광고 신청</CardTitle>
            <CardDescription>
              담당자가 24시간 내 연락드립니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>기업명</FormLabel>
                        <FormControl>
                          <Input placeholder="(주)캠퍼스러너" {...field} data-testid="input-company-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="representativeName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>대표자명</FormLabel>
                        <FormControl>
                          <Input placeholder="홍길동" {...field} data-testid="input-representative" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>전화번호</FormLabel>
                        <FormControl>
                          <Input placeholder="010-1234-5678" {...field} data-testid="input-advertiser-phone" />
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
                          <Input type="email" placeholder="contact@company.com" {...field} data-testid="input-advertiser-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <Button type="submit" className="w-full" disabled={isPending} data-testid="button-submit-advertiser">
                  {isPending ? "전송 중..." : "광고 신청하기"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
