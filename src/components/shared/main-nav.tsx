'use client';

import {
  BookHeart,
  CalendarDays,
  Image as ImageIcon,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import Link from 'next/link';

const navItems = [
  {
    href: '/profils',
    label: 'Profils',
    icon: Users,
  },
  {
    href: '/messages',
    label: 'Messages',
    icon: MessageSquare,
  },
  {
    href: '/album',
    label: 'Album Photo',
    icon: ImageIcon,
  },
  {
    href: '/agenda',
    label: 'Agenda',
    icon: CalendarDays,
  },
  {
    href: '/journal',
    label: 'Journal',
    icon: BookHeart,
  },
  {
    href: '/conversation',
    label: 'Idées de Sujets',
    icon: Sparkles,
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            className="justify-start"
            tooltip={{ children: item.label }}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
