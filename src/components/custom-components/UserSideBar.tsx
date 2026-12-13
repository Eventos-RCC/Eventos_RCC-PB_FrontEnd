
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUsers } from "@/hooks/users-hooks";
import { useIsMobile } from "@/hooks/use-mobile";

import {
    Bell,
    CalendarDays,
    Home,
    Loader,
    LogOut,
    Settings,
    User,
} from "lucide-react";

import { toast } from "sonner";

import { getUserInitials } from "@/utils/manipulateNames";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from "@/components/ui/sidebar";

type SidebarProps = {
    onMenuClick: (option: number) => void;
    activeOption: number;
};

export function AppSidebar({
    onMenuClick,
    activeOption,
}: SidebarProps) {
    const { userLogout, loading } = useUsers();
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();
    const isMobile = useIsMobile();

    const items = [
        {
            id: 0,
            title: "Home",
            icon: Home,
        },
        {
            id: 1,
            title: "Eventos",
            icon: CalendarDays,
        },
    ];

    useEffect(() => {
        const storedName = localStorage.getItem("username");

        if (storedName) {
            setUserName(storedName);
        } else {
            console.warn(
                "Nenhum nome de usuário encontrado na localStorage"
            );
        }
    }, []);

    const initials = getUserInitials(userName);

    async function handleLogout() {
        try {
            await userLogout();

            toast("Saindo...", {
                duration: 2000,
                icon: <Loader className="animate-spin text-green-700" />,
                style: {
                    backgroundColor: "#ffffff",
                    color: "green",
                    gap: "1rem",
                },
            });

            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Erro ao tentar fazer logout:", error);
            toast.error("Não foi possível sair da sua conta.");
        }
    }

    return (
        <Sidebar collapsible="icon">
            {/* Cabeçalho */}
            <SidebarHeader className="h-20 justify-center">
                <Link
                    to="/user"
                    className="flex items-center justify-center"
                >
                    <img
                        src="/assets/rccpb-01.png"
                        alt="Logo RCC-PB"
                        draggable="false"
                        className="h-12 w-auto object-contain group-data-[collapsible=icon]:hidden"
                    />

                    <span className="hidden text-lg font-bold text-green-700 group-data-[collapsible=icon]:block">
                        RCC
                    </span>
                </Link>
            </SidebarHeader>

            <div className="w-full px-2">
                <SidebarSeparator className="mx-0 w-full" />
            </div>

            {/* Menu principal */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Menu Principal
                    </SidebarGroupLabel>

                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.id}>
                                    <SidebarMenuButton
                                        tooltip={item.title}
                                        isActive={activeOption === item.id}
                                        onClick={() => onMenuClick(item.id)}
                                        className={`cursor-pointer
                                                    hover:bg-green-50
                                                    hover:text-green-700
                                                    data-[active=true]:!bg-green-100
                                                    data-[active=true]:!text-green-700
                                                    data-[active=true]:font-semibold
                                                    data-[active=true]:hover:!bg-green-100
                                                    data-[active=true]:hover:!text-green-700`}
                                    >
                                        <item.icon className="h-4 w-4" />
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <div className="w-full px-2">
                <SidebarSeparator className="mx-0 w-full" />
            </div>

            {/* Rodapé e menu da conta */}
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger className="hover:cursor-pointer" asChild>
                                <button
                                    type="button"
                                    disabled={loading}
                                    className="flex h-14 w-full min-w-0 items-center gap-2
                                                overflow-hidden rounded-md px-2
                                                text-left text-sm outline-none transition-colors
                                                hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                                                focus-visible:ring-2 focus-visible:ring-sidebar-ring
                                                data-[state=open]:bg-sidebar-accent
                                                group-data-[collapsible=icon]:justify-center
                                                group-data-[collapsible=icon]:gap-0
                                                group-data-[collapsible=icon]:px-0"
                                >
                                    <Avatar className="h-8 w-8 min-h-8 min-w-8 shrink-0">
                                        <AvatarFallback className="bg-green-600 text-white">
                                            {initials}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="grid min-w-0 flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                                        <span className="truncate font-semibold">
                                            {userName || "Usuário"}
                                        </span>

                                        <span className="truncate text-xs text-muted-foreground">
                                            Minha conta
                                        </span>
                                    </div>
                                </button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                side={isMobile ? "top" : "right"}
                                align="end"
                                sideOffset={8}
                                avoidCollisions
                                collisionPadding={12}
                                className="z-[100] w-56 max-w-[calc(100vw-24px)]"
                            >
                                <DropdownMenuLabel>
                                    Minha conta
                                </DropdownMenuLabel>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem className="cursor-pointer">
                                        <User className="mr-2 h-4 w-4" />
                                        <span>Perfil</span>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem className="cursor-pointer">
                                        <Settings className="mr-2 h-4 w-4" />
                                        <span>Configurações</span>
                                    </DropdownMenuItem>

                                    <DropdownMenuItem className="cursor-pointer">
                                        <Bell className="mr-2 h-4 w-4" />
                                        <span>Notificações</span>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onSelect={handleLogout}
                                    disabled={loading}
                                    className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                                >
                                    {loading ? (
                                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <LogOut className="mr-2 h-4 w-4" />
                                    )}

                                    <span>{loading ? "Saindo..." : "Logout"}</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}