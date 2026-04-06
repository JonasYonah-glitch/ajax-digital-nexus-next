import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface UserDropdownProps {
  user: any;
  isAdmin: boolean;
  onNavClick: (href: string, isSection: boolean) => void;
  onSignOut: () => void;
  t: (key: string) => string;
}

export function UserDropdown({ user, isAdmin, onNavClick, onSignOut, t }: UserDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label="Menu do usuário" className="gap-2 px-4 py-2 border border-ajax-black/10 dark:border-white/10 text-ajax-black/70 dark:text-ajax-white/70 hover:border-ajax-purple hover:text-ajax-purple font-semibold uppercase tracking-wider text-sm">
          <SolarIcon name="user" className="w-4 h-4" />
          <span className="max-w-[100px] truncate">
            {user.user_metadata?.name || user.email?.split('@')[0]}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-ajax-white dark:bg-ajax-depth border border-ajax-black/10 dark:border-white/10 shadow-xl">
        {isAdmin && (
          <>
            <DropdownMenuItem onClick={() => onNavClick('/admin/noticias', false)} className="">
              <SolarIcon name="shield" className="w-4 h-4 mr-2" />
              Admin
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={() => onNavClick('/cliente', false)} className="">
          <SolarIcon name="user" className="w-4 h-4 mr-2" />
          {t('client.title') || 'Painel'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onSignOut} className="text-red-600 dark:text-red-400">
          <SolarIcon name="log-out" className="w-4 h-4 mr-2" />
          {t('client.logout') || 'Sair'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
