import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/context/AuthContext';
import { DataProvider } from '@/lib/context/DataContext';
import { InsightsProvider } from '@/lib/context/InsightsContext';
import ConditionalAICoach from '@/components/ConditionalAICoach';

export const metadata: Metadata = {
  title: 'BachatBuddy - Rupee Wise, Future Bright',
  description: 'Personal finance management app to track expenses, income, budgets, and savings goals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <DataProvider>
            <InsightsProvider>
              {children}
              <ConditionalAICoach />
            </InsightsProvider>
          </DataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
