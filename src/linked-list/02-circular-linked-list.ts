type CircularSingly<T> = CircularNode<T> | null

class CircularNode<T>{
    constructor(
        public value: T,
        public next: CircularSingly<T> = null
    ){}
}

export class CircularLinkedList<T>{
    head: CircularSingly<T> = null;
    insert(value:T){
        const newNode = new CircularNode(value);
        if(!this.head){
            this.head = newNode;
            this.head.next = newNode; 
            return;
        }
        let currentNode = this.head
        while(currentNode.next !== this.head){
            currentNode = currentNode.next!
        }
        currentNode.next = newNode;
        newNode.next = this.head
    }

    print(){
        let currentNode = this.head
        while(currentNode && currentNode.next != this.head){
            console.log(currentNode.value +' '+currentNode.next!.value)
            currentNode = currentNode.next
        }
        console.log(currentNode!.value +' '+currentNode!.next!.value)
    }
}

