import { Tree } from './bst.js';

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const test = new Tree(array);
prettyPrint(test.root);
test.insert(51);
test.insert(50);
test.insert(7000);
test.insert(-2);
test.insert(-3);
test.insert(-2);

prettyPrint(test.root);
console.log('----------------------------------------------');
console.log(test.isBalancedWhile())
console.log(test.isBalancedRecur())
console.log(test.isBalancedForEach())

test.reBalance();
prettyPrint(test.root);

console.log(test.isBalancedWhile())
console.log(test.isBalancedRecur())
console.log(test.isBalancedForEach())
// test.insert(9000);
// console.log(test.height(9000));
// console.log(test.height(8));
// console.log(test.depth(8));

// console.log("levelOrder");
// test.levelOrderForEach((node) => {
//   console.log(node.data);
// })

// console.log("inOrder");
// test.inOrderForEach((node) => {
//   console.log(node.data);
// })

// console.log("preOrder");
// test.preOrderForEach((node) => {

//   console.log(node.data);
// })

// console.log("postOrder");
// test.postOrderForEach((node) => {
//   console.log(node.data);
// })
