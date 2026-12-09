import type { BitGrid } from "@ca-ts/algo/bit";
import { rectToArea, rectToSize, type Size } from "./rect";

export function getBoxInfo(historiesBitGrid: BitGrid[]) {
  let minArea = Infinity;
  let minBoxInfo: {
    tick: number;
    size: Size;
  } | null = null;
  let maxBoxInfo: {
    tick: number;
    size: Size;
  } | null = null;
  let maxArea = -Infinity;
  let maxSizeX = 0;
  let maxSizeY = 0;

  for (const [i, grid] of historiesBitGrid.entries()) {
    const boundingBoxPhase = grid.getBoundingBox();
    const size = rectToSize(boundingBoxPhase);
    if (maxSizeX < size.width) {
      maxSizeX = size.width;
    }
    if (maxSizeY < size.height) {
      maxSizeY = size.height;
    }
    const area = rectToArea(boundingBoxPhase);

    if (area < minArea) {
      minBoxInfo = {
        tick: i,
        size,
      };
      minArea = area;
    }
    if (area > maxArea) {
      maxBoxInfo = {
        tick: i,
        size,
      };
      maxArea = area;
    }
  }

  return {
    maxSizeX,
    maxSizeY,
    maxBoxInfo,
    minBoxInfo,
  };
}
