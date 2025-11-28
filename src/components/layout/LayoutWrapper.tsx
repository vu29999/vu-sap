"use client";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Navbar from "@/components/layout/Navbar/Navbar";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import { useState } from "react";
import { List } from "lucide-react";

interface Props {
  children: React.ReactNode;
  hideSidebar?: boolean;
}

const queryClient = new QueryClient();

const LayoutWrapper = ({ children, hideSidebar = false }: Props) => {
  // toggle menu state
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavbar = () => setIsOpen((prev) => !prev);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="text-[175%]">
        <ReactQueryDevtools initialIsOpen={true} />
      </div>
      <div className="flex min-h-screen overflow-hidden">
        <Navbar isOpen={isOpen} collapsed={collapsed} setCollapsed={setCollapsed} />
        {/* Overlay for mobile siderbar  */}
        {isOpen && (
          <div
            onClick={toggleNavbar}
            className=" fixed inset-0 z-99 bg-black lg:hidden opacity-55"
          ></div>
        )}
        <button
          className="fixed top-0 left-0 z-[100000] block rounded-r-lg border border-gray-300 bg-white p-2 shadow-md lg:hidden"
          onClick={toggleNavbar}
          aria-label="Toggle menu"
        >
          <List size={32} />
        </button>
        <main className="h-screen w-full overflow-x-hidden overflow-y-auto">
          <Header collapsed={collapsed} />
          <div className="flex flex-col lg:flex-row">
            <div className="w-full flex-1 lg:w-[calc(100%-248px)]">
              {children}
              <Footer />
            </div>
            {!hideSidebar && <Sidebar />}
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
};

export default LayoutWrapper;
