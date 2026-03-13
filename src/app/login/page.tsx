import {
  Box,
  Button,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { loginAsUser } from "@/features/portal-actions";
import { seedData } from "@/features/demo-store/seed-data";
import { productDecisions } from "@/lib/product-decisions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : undefined;

  return (
    <Box minH="100vh" bgGradient="linear(to-br, brand.700, sand.300, white)">
      <Container maxW="5xl" px="4" py={{ base: "8", md: "12" }}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="6" alignItems="start">
          <Box
            bg="blackAlpha.800"
            color="white"
            borderRadius="28px"
            p={{ base: "6", md: "8" }}
            boxShadow="0 28px 90px rgba(0, 0, 0, 0.18)"
          >
            <Stack gap="5">
              <Text textTransform="uppercase" letterSpacing="0.18em" fontSize="xs" color="whiteAlpha.700">
                First-pass MVP
              </Text>
              <Heading size={{ base: "xl", md: "2xl" }}>
                Teacher and parent workflows for daily hifz follow-up.
              </Heading>
              <Text color="whiteAlpha.800">
                This build includes a mobile-first shell, shared Qur&apos;an validation, teacher coverage access, parent visibility, messaging, and delivery logging using seeded demo data.
              </Text>
              <Stack gap="2" fontSize="sm" color="whiteAlpha.800">
                <Text>Students remain non-authenticated domain records in MVP.</Text>
                <Text>Progress snapshots follow the latest submitted actual performance range.</Text>
                <Text>
                  Page and juz&apos; are auto-populated and read-only:{" "}
                  {String(!productDecisions.allowManualQuranOverrides)}
                </Text>
              </Stack>
            </Stack>
          </Box>

          <Box bg="white" borderRadius="28px" p={{ base: "6", md: "8" }} boxShadow="0 24px 70px rgba(17, 44, 30, 0.12)">
            <Stack gap="6">
              <Stack gap="2">
                <Heading size="lg">Sign in as a demo user</Heading>
                <Text color="fg.muted">
                  Choose a seeded teacher or parent account to explore the MVP.
                </Text>
                {error ? <Text color="red.600">{error}</Text> : null}
              </Stack>

              <Stack gap="3">
                {seedData.users
                  .filter((user) => user.role !== "admin")
                  .map((user) => (
                    <form key={user.id} action={loginAsUser}>
                      <input type="hidden" name="userId" value={user.id} />
                      <Button
                        type="submit"
                        w="full"
                        justifyContent="space-between"
                        colorPalette={user.role === "teacher" ? "green" : "blue"}
                        variant={user.role === "teacher" ? "solid" : "subtle"}
                        size="lg"
                      >
                        <span>{user.name}</span>
                        <span>{user.role}</span>
                      </Button>
                    </form>
                  ))}
              </Stack>
            </Stack>
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
