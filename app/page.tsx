import { TokenTable } from "./components/TokenTable";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Header } from "./components/Header";
import { Toolbar } from "./components/Toolbar";
import { Footer } from "./components/Footer";
import { PageControls } from "./components/PageControls";


export default function Home() {
  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <Header />
      <Toolbar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-[1920px] mx-auto px-4 py-4 w-full overflow-hidden">
        <div className="mb-4 flex-shrink-0">
          <PageControls />
        </div>
        <div className="flex-1 min-h-0 w-full">
          <ErrorBoundary>
            <TokenTable />
          </ErrorBoundary>
        </div>
      </main>
      <Footer />
    </div>
  );
}
