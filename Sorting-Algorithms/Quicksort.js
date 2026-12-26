function quickSort(arr, left, right) {
  let pivot = getPivot(arr);

  let newArr = swapElements(arr, pivot,right)


  pivot = arr.length - 1;

  let leftItem = Number.NEGATIVE_INFINITY;
  let rightItem = Number.POSITIVE_INFINITY;
  let newtemp;
  while (leftItem < rightItem) {
    for (let i = 0; i < newArr.length; i++) {
      if (newArr[i] > newArr[pivot]) {
        leftItem = i;
        break;
      }
    }

    for (let j = newArr.length - 1; j > 0; j--) {
      if (newArr[j] < newArr[pivot]) {
        rightItem = j;
        break;
      }
    }

    newtemp = newArr[rightItem];
    newArr[rightItem] = newArr[leftItem];
    newArr[leftItem] = newtemp;

    leftItem++;
  }

  newtemp = arr[pivot];
  newArr[pivot] = newArr[leftItem];
  newArr[leftItem] = newtemp;

//   console.log(newArr);
//   console.log("Right item is " + rightItem);
//   console.log("Left item is " + leftItem);
  return arr;
}

function getPivot(arr) {
  let pivot;
  if (arr.length % 2 != 0) {
    pivot = Math.floor(arr.length / 2);
  } else {
    pivot = Math.floor(arr.length / 2) - 1;
  }
  return pivot;
}


function swapElements(arr,left , right){
    let temp = arr[right];
    arr[right] = arr[left];
    arr[left] = temp;
    return arr;
}

arr = [2, 6, 5, 3, 8, 7, 1, 0];

function sortQuick(arr){
    
    quickSort(arr, 0, arr.length - 1)
    newArr= quickSort( quickSort(arr, 0, arr.length - 1), 0, 3)
    
    console.log(quickSort( newArr, 3, arr.length - 1))
}
sortQuick(arr);
