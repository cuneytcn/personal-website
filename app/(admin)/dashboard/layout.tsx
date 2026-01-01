import { Container } from '@radix-ui/themes';
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
   return (
      <Container size="4" p="5">
         {children}
      </Container>
   );
}
