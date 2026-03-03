type NextType<T> = SinglyNode<T> | null;

class SinglyNode<T> {
    constructor(
        public value: T,
        public next: NextType<T> = null
    ){}
}

export class SinglyLinkedList<T>{
    head: NextType<T> = null;
    insert(value:T){
        const newNode = new SinglyNode(value)
        if(!this.head){
            this.head = newNode;
            return;
        }
        let currentValue = this.head;
        while(currentValue.next){
            currentValue = currentValue.next
        }
        currentValue.next = newNode
    }

    print(){
        let currentValue = this.head
        while(currentValue){
            console.log(currentValue.value)
            currentValue = currentValue.next
        }
    }
}