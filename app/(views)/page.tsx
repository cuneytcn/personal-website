import { Avatar, Box, Flex, Heading, Link, Text } from '@radix-ui/themes';

export default function Home() {
   return (
      <>
         <Flex direction="column" gap="5">
            <Flex align="center" gap="4" pt="5">
               <Box
                  asChild
                  style={{
                     width: '4rem',
                     height: '4rem',
                     strokeWidth: '1',
                     flexShrink: 0,
                  }}>
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     width="24"
                     height="24"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     strokeLinejoin="round">
                     <path d="m18 16 4-4-4-4"></path>
                     <path d="m6 8-4 4 4 4"></path>
                     <path d="m14.5 4-5 16"></path>
                  </svg>
               </Box>
               <Flex direction="column" maxWidth="400px" gap="2">
                  <Flex align="baseline" gap="2">
                     <Heading as="h3" size="5" color="gray">
                        Semicolon,
                     </Heading>
                     <Text
                        as="span"
                        size="2"
                        color="gray"
                        weight="light"
                        style={{ opacity: 0.5 }}>
                        Geliştirici Blogu
                     </Text>
                  </Flex>
                  <Text as="p" size="2" color="gray" weight="light">
                     Ben güzel ve sade şeyler tasarlayıp kodluyorum ve zaman
                     zaman bunlar hakkında yazılar yazıyorum.
                  </Text>
               </Flex>
            </Flex>

            <Box
               height="0.5px"
               style={{
                  backgroundColor: 'var(--gray-4)',
               }}
            />

            {/* Featured articles */}

            <Box
               asChild
               style={{
                  backgroundColor: 'var(--gray-2)',
                  borderRadius: 'var(--radius-5)',
                  border: '1px solid var(--gray-4)',
                  overflow: 'hidden',
               }}>
               <Flex asChild direction="column">
                  <ul>
                     {Array.from({ length: 4 }).map((_, index) => (
                        <Box
                           asChild
                           key={index}
                           px="5"
                           py="3"
                           position="relative"
                           className="hover:bg-(--gray-1)">
                           <li>
                              <Text
                                 as="span"
                                 color="gray"
                                 size="1"
                                 style={{ opacity: 0.5 }}>
                                 Haziran 2021
                              </Text>
                              <Text as="p" size="2" color="gray" weight="light">
                                 React ve Framer Motion ile Akıcı Animasyon
                              </Text>
                              <Box asChild position="absolute" inset="0">
                                 <Link href="/"></Link>
                              </Box>
                           </li>
                        </Box>
                     ))}
                  </ul>
               </Flex>
            </Box>

            {/* Recent Projects */}

            <Box asChild>
               <Flex asChild direction="column">
                  <ul>
                     {Array.from({ length: 5 }).map((_, index) => (
                        <Flex
                           asChild
                           key={index}
                           pb="4"
                           gap="4"
                           align="center"
                           position="relative">
                           <li>
                              <Avatar
                                 fallback="P"
                                 size="6"
                                 variant="soft"
                                 color="gray"
                              />
                              <Flex direction="column">
                                 <Text
                                    as="span"
                                    color="gray"
                                    size="1"
                                    style={{ opacity: 0.5 }}>
                                    Haziran 2021
                                 </Text>
                                 <Text
                                    as="p"
                                    size="2"
                                    color="gray"
                                    weight="light">
                                    React ve Framer Motion ile Akıcı Animasyon
                                 </Text>
                                 <Text as="span" color="bronze" size="1" mt="2">
                                    Projeyi İncele &#129034;
                                 </Text>
                                 <Box asChild position="absolute" inset="0">
                                    <Link href="/"></Link>
                                 </Box>
                              </Flex>
                           </li>
                        </Flex>
                     ))}
                  </ul>
               </Flex>
            </Box>
         </Flex>
      </>
   );
}
