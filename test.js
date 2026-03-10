import { Tree } from './bst.js';

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

//Create a binary search tree from an array of random numbers with each element having a value less than 100. You can create a function that returns an array of random numbers every time you call it if you wish.
function createRandomNumArray(size, maxValue) {
  let randomArray = [];
  for (let i = 0; i < size; i++) {
    randomArray[i] = Math.floor(Math.random() * maxValue);
  }
  return randomArray;
}
let randomNums = createRandomNumArray(20, 100);
console.log(randomNums.toString());
let test = new Tree(randomNums);
console.log('Tree after buildTree()');
prettyPrint(test.root);
// Confirm that the tree is balanced by calling isBalanced().
console.log(test.isBalancedWhile());
console.log(test.isBalancedForEach());
console.log(test.isBalancedRecur());

// Print out all elements in level, pre, post, and in order.
let elems = 'levelOrderForEach: ';
test.levelOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'preOrderForEach: ';
test.preOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'postOrderForEach: ';
test.postOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'inOrderForEach: ';
test.inOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);
// Unbalance the tree by adding several numbers whose value is more than 100.
test.insert(105);
test.insert(110);
test.insert(115);
test.insert(125);
test.insert(250);
test.insert(300);
console.log('Tree after multiple inserts');
prettyPrint(test.root);
// Confirm that the tree is unbalanced by calling isBalanced().
console.log(test.isBalancedWhile());
console.log(test.isBalancedForEach());
console.log(test.isBalancedRecur());
// Balance the tree by calling rebalance().
test.reBalance();
// Confirm that the tree is balanced by calling isBalanced().
console.log('Tree after reBalance()');
prettyPrint(test.root);
console.log(test.isBalancedWhile());
console.log(test.isBalancedForEach());
console.log(test.isBalancedRecur());
// Print out all elements in level, pre, post, and in order.
elems = 'levelOrderForEach: ';
test.levelOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'preOrderForEach: ';
test.preOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'postOrderForEach: ';
test.postOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);

elems = 'inOrderForEach: ';
test.inOrderForEach((node) => {
  elems += node.data + ', ';
});
console.log(elems);
