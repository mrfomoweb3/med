'use client'

import { Menu, Bell, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DashboardHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="text-foreground hover:bg-muted"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-semibold text-foreground">Healthcare Analytics</h1>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-muted relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-muted"
        >
          <User className="w-5 h-5" />
        </Button>
      </div>
    </header>
  )
}
