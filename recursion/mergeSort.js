
function mergeSort(arr,low = 0, high = arr.length-1){
    if(low>=high) return [];
    let mid = Math.floor((low+high)/2);
    mergeSort(arr,low,mid);
    mergeSort(arr,mid+1,high);
    merge1(arr,low,mid,high);
    return arr;
}

function merge1(arr,low,mid,high){
    let leftarr = [],rightarr=[];
    let n1 = mid-low+1,n2=high-mid;
    for(let i = low; i<=mid;i++){
        leftarr[i-low]=arr[i];
    }
    for(let i = mid+1;i<=high;i++){
        rightarr[i-1-mid]=arr[i];
    }
    let i=0,j=0,k=low;
    while(i<n1&&j<n2){
        if(leftarr[i]<=rightarr[j]){
            arr[k] = leftarr[i];
            i++;
            k++;
        }
        else{
            arr[k]=rightarr[j];
            j++;
            k++;
        }
    }
    while(i<n1){
        arr[k] = leftarr[i];
        i++;
        k++;
    }
    while(j<n2){
        arr[k] = rightarr[j];
        j++;
        k++;
    }
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));