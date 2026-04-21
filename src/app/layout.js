import './styles/globals.css';
import Sidebar from './components/Sidebar';

export const metadata = {
  title: 'Clara - Advanced RAG AI Platform',
  description: 'Educational AI with LangChain & Google Drive',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="main-layout">
          <Sidebar />
          <main className="page-container-full flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}