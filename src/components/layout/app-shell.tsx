import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";
import { logout } from "@/features/portal-actions";
import { env } from "@/lib/env";
import type { UserRole } from "@/types/domain";

const navByRole: Record<UserRole, { href: string; label: string }[]> = {
  admin: [],
  teacher: [
    { href: "/teacher", label: "Overview" },
    { href: "/teacher/students", label: "Students" },
    { href: "/teacher/messages", label: "Messages" },
  ],
  parent: [
    { href: "/parent", label: "Overview" },
    { href: "/parent/messages", label: "Messages" },
  ],
};

export function AppShell({
  role,
  title,
  subtitle,
  userName,
  children,
}: {
  role: UserRole;
  title: string;
  subtitle: string;
  userName: string;
  children: React.ReactNode;
}) {
  return (
    <Box minH="100vh" bgGradient="linear(to-b, sand.50, white)">
      <Container maxW="6xl" px={{ base: "4", md: "6" }} py={{ base: "4", md: "6" }}>
        <Stack gap="6">
          <Stack
            gap="4"
            bg="white"
            borderRadius="24px"
            borderWidth="1px"
            borderColor="blackAlpha.100"
            px={{ base: "4", md: "6" }}
            py={{ base: "4", md: "5" }}
            boxShadow="0 24px 70px rgba(17, 44, 30, 0.08)"
          >
            <Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" wrap="wrap">
              <Stack gap="1">
                <Text color="brand.fg" fontWeight="bold" textTransform="uppercase" fontSize="xs" letterSpacing="0.14em">
                  {env.NEXT_PUBLIC_APP_NAME}
                </Text>
                <Heading size={{ base: "lg", md: "xl" }}>{title}</Heading>
                <Text color="fg.muted">{subtitle}</Text>
              </Stack>
              <Stack align={{ base: "stretch", md: "end" }} gap="3">
                <Text fontWeight="medium">{userName}</Text>
                <form action={logout}>
                  <Button type="submit" variant="outline" size="sm">
                    Log out
                  </Button>
                </form>
              </Stack>
            </Flex>
            <HStack gap="3" wrap="wrap">
              {navByRole[role].map((item) => (
                <Button
                  key={item.href}
                  asChild
                  variant="subtle"
                  colorPalette="green"
                  borderRadius="full"
                  size="sm"
                >
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              ))}
            </HStack>
          </Stack>
          {children}
        </Stack>
      </Container>
    </Box>
  );
}
