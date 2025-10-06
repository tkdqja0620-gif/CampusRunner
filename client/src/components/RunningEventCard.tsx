import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

export interface RunningEvent {
  id: number;
  university: string;
  date: Date;
  time: string;
  location: string;
  capacity: number;
  currentParticipants: number;
  distance: string;
  estimatedTime: string;
  kakaoLink: string;
}

interface RunningEventCardProps {
  event: RunningEvent;
  onJoinClick: (event: RunningEvent) => void;
}

export default function RunningEventCard({ event, onJoinClick }: RunningEventCardProps) {
  const fillRate = (event.currentParticipants / event.capacity) * 100;
  const isFull = event.currentParticipants >= event.capacity;
  const isAlmostFull = fillRate >= 80;
  
  return (
    <Card className="hover-elevate overflow-visible transition-transform duration-300">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs" data-testid={`badge-university-${event.id}`}>
            {event.university}
          </Badge>
          <Badge 
            variant={isFull ? "destructive" : isAlmostFull ? "default" : "outline"}
            className="text-xs"
            data-testid={`badge-status-${event.id}`}
          >
            {isFull ? "마감" : isAlmostFull ? "마감 임박" : "모집중"}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-date-${event.id}`}>
            {format(event.date, 'M월 d일 (EEE)', { locale: ko })} {event.time}
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <span className="text-sm" data-testid={`text-location-${event.id}`}>{event.location}</span>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            <span>{event.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{event.estimatedTime}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span className="font-medium" data-testid={`text-participants-${event.id}`}>
                {event.currentParticipants}/{event.capacity}명
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{Math.round(fillRate)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                isFull ? 'bg-destructive' : isAlmostFull ? 'bg-chart-4' : 'bg-chart-3'
              }`}
              style={{ width: `${fillRate}%` }}
            />
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full" 
          disabled={isFull}
          onClick={() => onJoinClick(event)}
          data-testid={`button-join-${event.id}`}
        >
          {isFull ? "정원 마감" : "참여하기"}
        </Button>
      </CardFooter>
    </Card>
  );
}
