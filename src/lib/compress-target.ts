import { compressPdf } from "@/lib/compress";

export interface CompressTargetResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  targetSize: number;
  quality: number;
  iterations: number;
  withinTolerance: boolean;
}

const MAX_ITERATIONS = 12;
const TOLERANCE = 0.05; // 5 %

/**
 * Compress a PDF to a target file size using binary search over the quality
 * parameter (10–100). Returns the closest result found within 12 iterations.
 */
export async function compressToTargetSize(
  file: File,
  targetBytes: number
): Promise<CompressTargetResult> {
  const originalSize = file.size;

  // If target is larger than original, just return the original
  if (targetBytes >= originalSize) {
    return {
      blob: new Blob([file as unknown as BlobPart], { type: "application/pdf" }),
      originalSize,
      compressedSize: originalSize,
      targetSize: targetBytes,
      quality: 100,
      iterations: 0,
      withinTolerance: true,
    };
  }

  let low = 10;
  let high = 100;
  let best: CompressTargetResult | null = null;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const mid = Math.round((low + high) / 2);
    const result = await compressPdf(file, mid);

    // Track the best result (closest to target)
    if (
      !best ||
      Math.abs(result.compressedSize - targetBytes) <
        Math.abs(best.compressedSize - targetBytes)
    ) {
      best = {
        ...result,
        targetSize: targetBytes,
        quality: mid,
        iterations: i + 1,
        withinTolerance: false,
      };
    }

    // Check tolerance
    const deviation =
      Math.abs(result.compressedSize - targetBytes) / targetBytes;
    if (deviation <= TOLERANCE) {
      best.withinTolerance = true;
      return best;
    }

    // Binary search direction
    if (result.compressedSize > targetBytes) {
      high = mid - 1; // too large → lower quality
    } else {
      low = mid + 1; // too small → higher quality
    }

    // If search space exhausted, return best
    if (low > high) {
      break;
    }
  }

  return best!;
}
