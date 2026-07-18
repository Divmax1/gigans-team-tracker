import { Card, CardContent } from "@/components/ui/card"
import { WorkspaceMember, User } from "@prisma/client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface MemberCardProps {
  member: WorkspaceMember & { user: User }
  onClick?: () => void
}

export function MemberCard({ member, onClick }: MemberCardProps) {
  const initials = member.user.name.split(' ').map(n => n[0]).join('').toUpperCase()

  return (
    <Card className="cursor-pointer hover:border-primary transition-all hover:shadow-md" onClick={onClick}>
      <CardContent className="p-6 flex items-center gap-4">
        <Avatar className="h-16 w-16 border-2 border-muted">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${member.user.name}`} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate">{member.user.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{member.user.email}</p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Level {member.level}</Badge>
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5">
              {member.xp} XP
            </Badge>
          </div>
        </div>
        <div className="text-right flex flex-col items-end gap-1">
          <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Role</span>
          <span className="text-sm font-medium">{member.role}</span>
          <div className="flex items-center gap-1 mt-1 text-accent font-medium text-sm">
            🔥 {member.currentStreak}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
