export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  const result: number[] = [];

  let i = collection1.length - 1;
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection2.length || k < collection3.length){
    const val1 = i >= 0 ? collection1[i] : Infinity;
    const val2 = j < collection2.length ? collection2[j] : Infinity;
    const val3 = k < collection3.length ? collection3[k] : Infinity;

    if (val1 <= val2 && val1 <= val3) {
      result.push(val1);
      i--;
    }else if(val2 <= val1 && val2 <= val3){
      result.push(val2);
      j++;
    }else{
      result.push(val3);
      k++;
    }
  }

  return result;
}
