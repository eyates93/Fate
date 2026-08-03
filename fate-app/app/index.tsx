import { Redirect } from 'expo-router';
import { useFateStore } from '@/store/fateStore';

export default function Index() {
  const onboardingDone = useFateStore((s) => s.onboardingDone);
  if (onboardingDone) {
    return <Redirect href="/(tabs)/discover" />;
  }
  return <Redirect href="/welcome" />;
}
