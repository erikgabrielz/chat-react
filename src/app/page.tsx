"use client"

import { HomePage } from "@/components/HomePage";
import { UserProvider } from "@/contexts/userContext";

export default function Home() {

  return (
    <UserProvider>
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="text-3xl my-3">Chat Simples</h1>
        <HomePage />        
      </div>
    </UserProvider>
  );
}
