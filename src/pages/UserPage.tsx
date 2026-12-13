import { useEffect, useState } from "react";

import { CreateEventCard } from "@/components/custom-components/CreateEventCard";
import { EventCard } from "@/components/custom-components/EventCard";
import { AppSidebar } from "@/components/custom-components/UserSideBar";

import { Button } from "@/components/ui/button";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { useEvents } from "@/hooks/events-hooks";
import { getFirstName } from "@/utils/manipulateNames";

import { SquarePen } from "lucide-react";

export function UserPage({
  children,
}: {
  children: React.ReactNode;
}) {
  const { events, getEvents } = useEvents();

  const [userName, setUserName] = useState("");
  const [sideBarOption, setSideBarOption] = useState(0);
  const [showCreateEventCard, setShowCreateEventCard] = useState(false);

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

  useEffect(() => {
    getEvents();
  }, []);

  const firstName = getFirstName(userName);

  function handleMenuClick(option: number) {
    setSideBarOption(option);

    if (option === 1) {
      setShowCreateEventCard(false);
    }
  }

  return (
    <SidebarProvider className="min-h-svh w-full">
      <AppSidebar
        onMenuClick={handleMenuClick}
        activeOption={sideBarOption}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        {/* Cabeçalho do conteúdo */}
        <header className="flex h-14 shrink-0 items-center px-4">
          <SidebarTrigger className="hover:cursor-pointer" />
        </header>

        {/* Conteúdo principal */}
        <div className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">
          {children}

          {sideBarOption === 0 && (
            <div className="flex h-full w-full flex-col items-center justify-start">
              <h1 className="text-center text-2xl font-normal">
                Olá {firstName}, seja bem-vindo ao site de
                eventos da Renovação Carismática Católica da
                Paraíba!
              </h1>
            </div>
          )}

          {sideBarOption === 1 && (
            <div className="flex h-full w-full flex-col items-center justify-start gap-2">
              {showCreateEventCard ? (
                <div className="flex w-full justify-center">
                  <CreateEventCard />
                </div>
              ) : (
                <>
                  <div className="flex w-full justify-end">
                    <Button
                      className="w-full cursor-pointer bg-green-600 hover:bg-green-700 sm:w-48"
                      onClick={() =>
                        setShowCreateEventCard(true)
                      }
                    >
                      <SquarePen />
                      Criar evento
                    </Button>
                  </div>

                  {events.length > 0 ? (
                    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {events.map((event) => (
                        <EventCard
                          key={event.id}
                          event={event}
                          onDeleted={() => getEvents()}
                          onUpdated={() => getEvents()}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-8 flex w-full justify-center text-center text-gray-600">
                      <p>
                        No momento não há nenhum evento
                        cadastrado.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </SidebarProvider>
  );
}