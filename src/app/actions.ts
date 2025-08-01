'use server';
import {
  improveBiography,
  type ImproveBiographyInput,
} from '@/ai/flows/improve-biography';

export async function handleImproveBiography(input: ImproveBiographyInput) {
  try {
    const output = await improveBiography(input);
    return { data: output };
  } catch (error) {
    console.error('Error improving biography:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { error: errorMessage };
  }
}
