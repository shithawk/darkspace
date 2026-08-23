import { looksLikeCrisis } from '@/lib/detectCrisis';
import { Linking } from 'react-native';

export const IASP_URL = 'https://www.iasp.info/suicidalthoughts/';

export async function openHelpLine() {
  const canCall = await Linking.canOpenURL('tel:988');
  if (canCall) {
    await Linking.openURL('tel:988');
    return;
  }
  await Linking.openURL(IASP_URL);
}

export async function openIasp() {
  await Linking.openURL(IASP_URL);
}

export { looksLikeCrisis };
