import {
   Avatar,
   Badge,
   Box,
   Button,
   Flex,
   Heading,
   Link,
   Text,
   TextField,
} from '@radix-ui/themes';
import ThemeSwitcher from './theme_switcher';

export default function Header() {
   return (
      <Box
         asChild
         p="5"
         height="fit-content"
         position={{
            initial: 'relative',
            sm: 'sticky',
         }}
         top={{
            sm: '5',
         }}
         style={{
            backgroundColor: 'var(--gray-2)',
            borderRadius: 'var(--radius-5)',
            border: '1px solid var(--gray-4)',
         }}>
         <header>
            <Flex direction="column" gap="5">
               <Flex justify="between" align="center">
                  <Avatar
                     fallback="C"
                     radius="full"
                     size="7"
                     variant="soft"
                     color="gray"
                  />
                  {/* Theme Switcher Here */}
                  <ThemeSwitcher />
               </Flex>

               <Flex direction="column" gap="2">
                  <Heading as="h1" size="5" weight="regular" color="gray">
                     Cüneyt Cengiz
                  </Heading>

                  <Flex direction="column" gap="1">
                     <Link href="mailto:cuneyt.cengiz.io" size="2" color="gray">
                        iletisim@cuneytc.dev 📧
                     </Link>

                     <Link
                        href="https://cuneytc.dev"
                        target="_blank"
                        size="2"
                        color="gray">
                        cuneytc.dev 🌍
                     </Link>
                  </Flex>
               </Flex>

               <Flex wrap="wrap" gap="2">
                  {Array.from({ length: 5 }).map((_, index) => (
                     <Badge key={index} size="2" color="gray" variant="soft">
                        JavaScript
                     </Badge>
                  ))}
               </Flex>

               <TextField.Root
                  placeholder="mail@example.com"
                  color="gray"
                  variant="soft"
                  size="3"
                  name="input"
                  style={{
                     fontSize: 'var(--font-size-2)',
                  }}>
                  <TextField.Slot side="right" px="1">
                     <Button
                        color="gray"
                        variant="soft"
                        highContrast
                        size="2"
                        style={{
                           fontSize: 'var(--font-size-1)',
                           fontWeight: 'var(--font-weight-light)',
                           cursor: 'pointer',
                        }}>
                        Abone ol
                     </Button>
                  </TextField.Slot>
               </TextField.Root>

               <Flex direction="column" gap="2">
                  <Heading as="h4" size="4" weight="light" color="gray">
                     Hakkımda
                  </Heading>

                  <Text as="p" color="gray" size="2" weight="light">
                     Dijital tasarım ve geliştirme dünyası sürekli gelişiyor ve
                     son 4 yıldır benim rolüm de buna paralel olarak değişti.
                  </Text>

                  <Flex justify="between" align="center" mt="2">
                     <Flex align="center" gap="1">
                        <svg
                           stroke="currentColor"
                           fill="currentColor"
                           strokeWidth="0"
                           viewBox="0 0 256 256"
                           height="1em"
                           width="1em"
                           xmlns="http://www.w3.org/2000/svg">
                           <path d="M67.79,62.74a4,4,0,0,0-7.58,0l-40,120A4,4,0,0,0,24,188h80a4,4,0,0,0,3.79-5.26ZM29.55,180,64,76.65,98.45,180ZM204,76a48,48,0,1,0-48,48A48.05,48.05,0,0,0,204,76Zm-88,0a40,40,0,1,1,40,40A40,40,0,0,1,116,76Zm108,72H136a4,4,0,0,0-4,4v56a4,4,0,0,0,4,4h88a4,4,0,0,0,4-4V152A4,4,0,0,0,224,148Zm-4,56H140V156h80Z"></path>
                        </svg>
                        <Text as="span" size="1" color="gray" weight="light">
                           4 Yıl Geliştirici Deneyimi
                        </Text>
                     </Flex>
                     <Flex align="center" gap="1">
                        <svg
                           stroke="currentColor"
                           fill="currentColor"
                           strokeWidth="0"
                           viewBox="0 0 256 256"
                           height="1em"
                           width="1em"
                           xmlns="http://www.w3.org/2000/svg">
                           <path d="M244,152a4,4,0,0,1-4,4H220v20a4,4,0,0,1-8,0V156H192a4,4,0,0,1,0-8h20V128a4,4,0,0,1,8,0v20h20A4,4,0,0,1,244,152ZM56,68H76V88a4,4,0,0,0,8,0V68h20a4,4,0,0,0,0-8H84V40a4,4,0,0,0-8,0V60H56a4,4,0,0,0,0,8ZM184,196H172V184a4,4,0,0,0-8,0v12H152a4,4,0,0,0,0,8h12v12a4,4,0,0,0,8,0V204h12a4,4,0,0,0,0-8ZM216.48,77.17,77.17,216.49a12,12,0,0,1-17,0L39.51,195.8a12,12,0,0,1,0-17L178.83,39.51a12,12,0,0,1,17,0L216.48,60.2A12,12,0,0,1,216.48,77.17ZM170.34,112,144,85.66,45.17,184.49a4,4,0,0,0,0,5.65l20.68,20.69a4,4,0,0,0,5.66,0Zm40.49-46.14L190.14,45.17a4,4,0,0,0-5.66,0L149.65,80,176,106.34l34.83-34.83A4,4,0,0,0,210.83,65.86Z"></path>
                        </svg>
                        <Text as="span" size="1" color="gray" weight="light">
                           24 Proje
                        </Text>
                     </Flex>
                  </Flex>
               </Flex>

               <Box
                  height="0.5px"
                  style={{
                     backgroundColor: 'var(--gray-4)',
                  }}
               />

               <Flex direction="column" gap="2">
                  <Heading as="h4" size="4" weight="light" color="gray">
                     İş Geçmişi
                  </Heading>

                  <Flex asChild direction="column" gap="1">
                     <ul>
                        {Array.from({ length: 3 }).map((_, index) => (
                           <Flex
                              asChild
                              key={index}
                              justify="between"
                              gap="2"
                              mt="2">
                              <li>
                                 <Flex direction="column" gap="1">
                                    <Text
                                       as="span"
                                       size="2"
                                       color="gray"
                                       weight="light">
                                       Yazılım Geliştirici
                                    </Text>
                                    <Text
                                       as="span"
                                       size="1"
                                       color="gray"
                                       weight="light"
                                       style={{
                                          opacity: 0.5,
                                       }}>
                                       Tech Company Inc. · Tam Zamanlı
                                    </Text>
                                 </Flex>
                                 <Text
                                    as="span"
                                    size="1"
                                    color="gray"
                                    weight="light">
                                    Haziran 2021
                                 </Text>
                              </li>
                           </Flex>
                        ))}
                     </ul>
                  </Flex>
               </Flex>
            </Flex>
         </header>
      </Box>
   );
}
