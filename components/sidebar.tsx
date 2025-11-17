'use client'

import { useState } from 'react'
import { ChevronLeft, BarChart3, Lock, Database, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { icon: BarChart3, label: 'Analytics', href: '#analytics', active: true },
  { icon: Database, label: 'Patients', href: '#patients', active: false },
  { icon: Lock, label: 'Encryption', href: '#security', active: false },
  { icon: Settings, label: 'Configuration', href: '#config', active: false },
]

export function Sidebar({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <div
      className={`${
        open ? 'w-64' : 'w-20'
      } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col`}
    >
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <div className={`flex items-center gap-2 ${open ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Lock className="w-4 h-4 text-sidebar-primary-foreground" />
          </div>
          <span className="font-bold text-sidebar-foreground text-sm">MedVault</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform ${!open ? 'rotate-180' : ''}`} />
        </Button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              item.active
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {open && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          {open && <span>Logout</span>}
        </Button>
      </div>
    </div>
  )
}
