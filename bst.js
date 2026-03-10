import { Node } from './node.js';

class Tree {
  constructor(array) {
    this.root = this.#buildTree(array);
  }

  #buildTree(array) {
    //sort array and remove duplicates.
    const sortedArray = [...new Set(array.sort((a, b) => a - b))];
    console.log(sortedArray.toString());
    return this.#sortedArrayToBSTRecur(sortedArray);
  }

  #sortedArrayToBSTRecur(arr, start = 0, end = arr.length - 1) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(arr[mid]);

    // Divide from middle element
    root.left = this.#sortedArrayToBSTRecur(arr, start, mid - 1);
    root.right = this.#sortedArrayToBSTRecur(arr, mid + 1, end);

    return root;
  }

  includes(value, node = this.root) {
    if (node === null) return false;

    if (value === node.data) {
      return true;
    } else if (value < node.data) {
      return this.includes(value, node.left);
    } else {
      return this.includes(value, node.right);
    }
  }

  insert(value, node = this.root) {
    if (node === null) return new Node(value);

    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else if (value > node.data) {
      node.right = this.insert(value, node.right);
    }

    return node;
  }

  deleteItem(value, node = this.root) {
    if (node === null) return;

    if (value < node.data) {
      node.left = this.deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = this.deleteItem(value, node.right);
    } else if (value === node.data) {
      //case 1: node is a leaf node
      if (node.left === null && node.right === null) return null;
      //case 2: node has one child
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      //case 3: if node has two children, replace node with its inorder successor
      //find inorder succesor
      let successor = this.inorderSuccessor(node);
      this.deleteItem(successor.data, node);
      node.data = successor.data;
    }
    return node;
  }

  inorderSuccessor(node) {
    let currNode = node.right;
    while (currNode.left !== null) {
      currNode = currNode.left;
    }

    return currNode;
  }

  levelOrderForEach(callback, queue = [this.root]) {
    if (typeof callback !== 'function')
      throw new Error('Must pass in a callback function.');

    if (queue.length === 0) return;

    let currNode = queue.pop();

    if (currNode.left) queue.unshift(currNode.left);

    if (currNode.right) queue.unshift(currNode.right);

    callback(currNode);
    this.levelOrderForEach(callback, queue);
  }

  inOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Must pass in a callback function.');

    if (node === null) return;

    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Must pass in a callback function.');

    if (node === null) return;

    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Must pass in a callback function.');

    if (node === null) return;

    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  height(value, node = this.#getNode(value), nodeStack = []) {
    if (node === null) {
      const height = nodeStack.length - 1;
      return height < 0 ? undefined : height;
    }

    nodeStack.push(node);
    const leftHeight = this.height(value, node.left, nodeStack);
    const rightHeight = this.height(value, node.right, nodeStack);
    nodeStack.pop(node);

    return leftHeight > rightHeight ? leftHeight : rightHeight;
  }

  depth(value, node = this.root, nodeStack = []) {
    if (node === null) return;

    if (node.data === value) return nodeStack.length;

    nodeStack.push(node);
    const leftHeight = this.depth(value, node.left, nodeStack);
    const rightHeight = this.depth(value, node.right, nodeStack);
    nodeStack.pop(node);

    if (leftHeight) return leftHeight;
    else if (rightHeight) return rightHeight;
  }

  isBalancedForEach() {
    let balanced = true;
    this.levelOrderForEach((node) => {
      let leftHeight = 0;
      let rightHeight = 0;
      if (node.left !== null) {
        leftHeight = this.height(node.left.data, node.left);
      }
      if (node.right !== null) {
        rightHeight = this.height(node.right.data, node.right);
      }
      if (Math.abs(leftHeight - rightHeight) > 1) {
        balanced = false;
      }
    });

    return balanced;
  }
  isBalancedWhile() {
    let nodeStack = [this.root];

    while (nodeStack.length > 0) {
      let node = nodeStack.pop();
      let leftHeight = 0;
      let rightHeight = 0;
      if (node.left !== null) {
        nodeStack.push(node.left);
        leftHeight = this.height(node.left.data, node.left);
      }
      if (node.right !== null) {
        nodeStack.push(node.right);
        rightHeight = this.height(node.right.data, node.right);
      }

      if (Math.abs(leftHeight - rightHeight) > 1) return false;
    }
    return true;
  }

  isBalancedRecur(node = this.root, balancedBool = { value: true }) {
    if (node === null) return;
    let leftHeight = 0;
    let rightHeight = 0;
    if (node.left !== null) {
      leftHeight = this.height(node.left.data, node.left);
    }
    if (node.right !== null) {
      rightHeight = this.height(node.right.data, node.right);
    }
    if (Math.abs(leftHeight - rightHeight) > 1) {
      balancedBool.value = false;
      return balancedBool.value;
    }
    this.isBalancedRecur(node.left, balancedBool);
    this.isBalancedRecur(node.right, balancedBool);
    return balancedBool.value;
  }

  reBalance() {
    let nodeValues = [];
    this.inOrderForEach((node) => {
      nodeValues.push(node.data);
    });
    this.root = this.#sortedArrayToBSTRecur(nodeValues);
  }

  //returns the node with the given value
  #getNode(value, node = this.root) {
    if (node === null) {
      return null;
    }
    if (value === node.data) return node;

    if (value < node.data) {
      return this.#getNode(value, node.left);
    } else if (value > node.data) {
      return this.#getNode(value, node.right);
    }
  }
}

export { Tree };
