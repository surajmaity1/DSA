function merge(input: number[], low: number, middle: number, high: number) {
  const space = [];

  let firstIndex = low;
  let secondIndex = middle + 1;
  let spaceIndex = low;

  while (firstIndex <= middle && secondIndex <= high) {
    space[spaceIndex++] =
      input[firstIndex]! < input[secondIndex]!
        ? input[firstIndex++]
        : input[secondIndex++];
  }

  while (firstIndex <= middle) {
    space[spaceIndex++] = input[firstIndex++];
  }

  while (secondIndex <= high) {
    space[spaceIndex++] = input[secondIndex++];
  }

  for (let index = low; index <= high; index++) {
    input[index] = space[index]!;
  }
}

function recursiveMergeSort(input: number[], low: number, high: number) {
  if (low < high) {
    const middle = Math.floor(low + (high - low) / 2);
    recursiveMergeSort(input, low, middle);
    recursiveMergeSort(input, middle + 1, high);
    merge(input, low, middle, high);
  }
}

function iterativeMergeSort(input: number[]) {
  const size = input.length;
  let outerIndex = 2;

  for (outerIndex = 2; outerIndex <= size; outerIndex *= 2) {
    for (
      let innerIndex = 0;
      innerIndex + outerIndex - 1 < size;
      innerIndex += outerIndex
    ) {
      const left = innerIndex;
      const right = innerIndex + outerIndex - 1;

      merge(input, left, Math.floor((left + right) / 2), right);
    }
  }

  if (Math.floor(outerIndex / 2) < size) {
    merge(input, 0, Math.floor(outerIndex / 2) - 1, size - 1);
  }
}

function main() {
  const input = [4, 6, 2, 5, 7, 9, 1, 3, 8, 0, 6.7];
  console.log(`Before sort: ${input.join(", ")}`);
  // recursiveMergeSort(input, 0, input.length - 1);
  iterativeMergeSort(input);
  console.log(`After sort:  ${input.join(", ")}`);
}

main();
