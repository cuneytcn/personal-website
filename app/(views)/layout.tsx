import Header from '@/components/header';
import Sidebar from '@/components/sidebar';
import { Container, Grid } from '@radix-ui/themes';
import { ReactNode } from 'react';

export default function ViewsLayout({ children }: { children: ReactNode }) {
   return (
      <Container size="4" p="5">
         <Grid
            columns={{
               initial: '1',
               sm: '18rem 1fr',
               lg: '20rem minmax(37rem, 1fr) auto',
            }}
            gap="5">
            <Header />
            <main>{children}</main>
            <Sidebar />
         </Grid>
      </Container>
   );
}
