console.log("Welcome to Codearemos");
console.log("================================================");
console.log("This is a data structures and algorithms course");
console.log("================================================");
console.log("================================================");

import {CircularLinkedList} from './linked-list/02-circular-linked-list' 

const circularNode = new CircularLinkedList();

circularNode.insert(3)
circularNode.insert(7)
circularNode.insert(9)
circularNode.insert(11)
circularNode.insert(2)

circularNode.print()