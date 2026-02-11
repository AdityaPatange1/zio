"use client";

import { useState, useMemo } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CHARACTERS, GAME_THEMES, type Character, type GameTheme } from "@/lib/game-data";
import { Gamepad2, User, Map, MessageSquare, RotateCcw } from "lucide-react";

type GameStep = "start" | "character" | "theme" | "chat";

export default function GamePage() {
  const [step, setStep] = useState<GameStep>("start");
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<GameTheme | null>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body:
          selectedCharacter && selectedTheme
            ? {
                characterName: selectedCharacter.name,
                characterDescription: selectedCharacter.description,
                themeName: selectedTheme.name,
                themeDescription: selectedTheme.description,
              }
            : {},
      }),
    [selectedCharacter?.id, selectedTheme?.id]
  );

  const { messages, sendMessage, status, error } = useChat({
    transport,
  });

  const [input, setInput] = useState("");

  const handleStart = () => setStep("character");
  const handleCharacterSelect = (c: Character) => {
    setSelectedCharacter(c);
    setStep("theme");
  };
  const handleThemeSelect = (t: GameTheme) => {
    setSelectedTheme(t);
    setStep("chat");
  };
  const handleNewGame = () => {
    setStep("start");
    setSelectedCharacter(null);
    setSelectedTheme(null);
    setInput("");
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input.trim() });
    setInput("");
  };

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar className="border-r border-sidebar-border">
        <SidebarHeader className="border-b border-sidebar-border p-4">
          <span className="font-semibold text-sidebar-foreground">Zio Game</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-muted-foreground">Game</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={handleNewGame} className="cursor-pointer">
                    <RotateCcw className="size-4" />
                    <span>New game</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <Separator className="my-2" />
          <SidebarGroup>
            <SidebarGroupLabel className="text-muted-foreground">Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton className="cursor-default" disabled>
                    <User className="size-4" />
                    <span className="truncate">
                      {selectedCharacter ? selectedCharacter.name : "No character"}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="cursor-default" disabled>
                    <Map className="size-4" />
                    <span className="truncate">
                      {selectedTheme ? selectedTheme.name : "No theme"}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="border-t border-sidebar-border p-2 text-xs text-muted-foreground">
          Role-play adventure · B&W theme
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b border-border px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-6" />
          <span className="text-sm font-medium">
            {step === "start" && "Start"}
            {step === "character" && "Choose character"}
            {step === "theme" && "Choose theme"}
            {step === "chat" && "Adventure"}
          </span>
        </header>
        <main className="flex flex-1 flex-col p-4 md:p-6">
          {step === "start" && (
            <div className="mx-auto flex max-w-lg flex-col items-center justify-center gap-6 py-12">
              <Gamepad2 className="size-16 text-muted-foreground" />
              <div className="space-y-2 text-center">
                <h1 className="text-2xl font-bold">Zio Game</h1>
                <p className="text-muted-foreground">
                  Pick a character and a setting, then dive into a text adventure.
                </p>
              </div>
              <Button size="lg" onClick={handleStart}>
                Start game
              </Button>
            </div>
          )}

          {step === "character" && (
            <div className="mx-auto w-full max-w-2xl space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold">Choose your character</h2>
                <p className="text-muted-foreground">Select one to play as.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {CHARACTERS.map((c) => (
                  <Card
                    key={c.id}
                    className="cursor-pointer border-border bg-card transition-colors hover:bg-accent/50"
                    onClick={() => handleCharacterSelect(c)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{c.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="text-sm">{c.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === "theme" && (
            <div className="mx-auto w-full max-w-2xl space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold">Choose the setting</h2>
                <p className="text-muted-foreground">Where will your adventure take place?</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {GAME_THEMES.map((t) => (
                  <Card
                    key={t.id}
                    className="cursor-pointer border-border bg-card transition-colors hover:bg-accent/50"
                    onClick={() => handleThemeSelect(t)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{t.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="text-sm">{t.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === "chat" && selectedCharacter && selectedTheme && (
            <div className="flex flex-1 flex-col gap-4">
              <div className="rounded-lg border border-border bg-card p-2 text-sm text-muted-foreground">
                Playing as <strong className="text-foreground">{selectedCharacter.name}</strong> in{" "}
                <strong className="text-foreground">{selectedTheme.name}</strong>.
              </div>
              <ScrollArea className="flex-1 rounded-lg border border-border p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="space-y-2">
                      <p className="text-muted-foreground">
                        Say what you do or where you go to begin. Or start with an opening scene.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => sendMessage({ text: "Begin the adventure. Describe the scene and what I see." })}
                      >
                        Begin adventure
                      </Button>
                    </div>
                  )}
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={
                        message.role === "user"
                          ? "ml-auto max-w-[85%] rounded-lg bg-primary px-3 py-2 text-primary-foreground"
                          : "max-w-[85%] rounded-lg border border-border bg-muted/50 px-3 py-2"
                      }
                    >
                      <span className="text-xs font-medium text-muted-foreground">
                        {message.role === "user" ? "You" : "Game master"}
                      </span>
                      <div className="mt-1 whitespace-pre-wrap text-sm">
                        {message.parts.map((part, i) => {
                          if (part.type === "text") {
                            return <span key={`${message.id}-${i}`}>{part.text}</span>;
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  ))}
                  {status === "streaming" && (
                    <div className="max-w-[85%] rounded-lg border border-border bg-muted/50 px-3 py-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        Game master
                      </span>
                      <div className="mt-1 text-sm text-muted-foreground">...</div>
                    </div>
                  )}
                </div>
              </ScrollArea>
              {error && (
                <p className="text-sm text-destructive">
                  Something went wrong. Check your API key and try again.
                </p>
              )}
              <form onSubmit={handleSend} className="flex gap-2">
                <Input
                  placeholder="Describe your action or reply..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={status === "submitted" || status === "streaming"}
                  className="flex-1 border-border bg-background"
                />
                <Button type="submit" disabled={!input.trim() || status === "submitted" || status === "streaming"}>
                  <MessageSquare className="size-4" />
                </Button>
              </form>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
}
