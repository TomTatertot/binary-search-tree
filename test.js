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
console.log('----------------------------------------------');
console.log(test.includes());
test.insert(7);
console.log(test.inorderSuccessor(test.root.right))
// test.insert(2)
test.deleteItem(8);
prettyPrint(test.root);
