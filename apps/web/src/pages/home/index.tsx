import { NextPage } from 'next';
import Head from 'next/head';
import { Stack, Title, Text, Button } from '@mantine/core';
import { useRouter } from 'next/router';

import { accountApi } from 'resources/account';
import { RoutePath } from 'routes';

const Home: NextPage = () => {
  const router = useRouter();
  // Temporarily disable authentication for debugging
  const user = null;
  const isLoading = false;
  // const { data: user, isLoading } = accountApi.useGet();

  if (isLoading) {
    return (
      <>
        <Head>
          <title>Loading...</title>
        </Head>
        <Stack align="center" mt="xl">
          <Text>Loading...</Text>
        </Stack>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Head>
          <title>PropertyFlow - Welcome</title>
        </Head>
        <Stack align="center" mt="xl" gap="lg">
          <Title order={1}>Welcome to PropertyFlow</Title>
          <Text size="lg" c="dimmed">
            Your property management solution
          </Text>
          <Text size="sm" c="dimmed">
            Debug: No user session found
          </Text>
          <Stack gap="sm">
            <Button 
              size="lg" 
              onClick={() => router.push(RoutePath.SignIn)}
            >
              Sign In
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => router.push(RoutePath.SignUp)}
            >
              Sign Up
            </Button>
          </Stack>
        </Stack>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>PropertyFlow Dashboard</title>
      </Head>
      <Stack align="center" mt="xl" gap="lg">
        <Title order={1}>Welcome back, {user.firstName}!</Title>
        <Text size="lg" c="dimmed">
          Your property management dashboard is coming soon...
        </Text>
        <Text size="sm" c="dimmed">
          Sprint 1 foundation is complete. Sprint 2 will add the full dashboard.
        </Text>
      </Stack>
    </>
  );
};

export default Home;
