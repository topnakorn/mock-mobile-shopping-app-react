import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MyAisle from "./pages/MyAisle";
import RefillReady from "./pages/RefillReady";
import HolidayLunches from "./pages/HolidayLunches";
import DinnerSpecials from "./pages/DinnerSpecials";
import CategoryOverview from "./pages/CategoryOverview";
import SidebarView from "./pages/SidebarView";
import Lists from "./pages/Lists";
import ListDetail from "./pages/ListDetail";
import Products from "./pages/Products";
import Specials from "./pages/Specials";
import More from "./pages/More";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-aisle" element={<MyAisle />} />
          <Route path="/refill-ready" element={<RefillReady />} />
          <Route path="/holiday-lunches" element={<HolidayLunches />} />
          <Route path="/dinner-specials" element={<DinnerSpecials />} />
          <Route path="/category-overview" element={<CategoryOverview />} />
          <Route path="/sidebar-view" element={<SidebarView />} />
          <Route path="/lists" element={<Lists />} />
          <Route path="/lists/:listId" element={<ListDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/specials" element={<Specials />} />
          <Route path="/more" element={<More />} />
          <Route path="/checkout" element={<Checkout />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
