const BinaryST = require('./binarySearchTree');
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

function giveRandArr(length,min,max){
    return Array.from({length},()=>{
        return Math.floor(Math.random()*(max-min+1) + min);
    });
}

const testerBST = new BinaryST(giveRandArr(12,1,100));

console.log(testerBST.isBalanced());
console.log("");

testerBST.levelOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.preOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.postOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.inOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");

testerBST.insert(108);
testerBST.insert(104);
testerBST.insert(112);
testerBST.insert(106);
testerBST.insert(110);

console.log(testerBST.isBalanced());
console.log("");
testerBST.rebalance();
console.log(testerBST.isBalanced());
console.log("");

testerBST.levelOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.preOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.postOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");
testerBST.inOrderForEach((value)=>{process.stdout.write(`${value} `)});
console.log("");

prettyPrint(testerBST.root);