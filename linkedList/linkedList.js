const { prependListener } = require("node:cluster");

class Node {
    constructor(value = null,node = null){
        this.data = value;
        this.next = node;
    }
};

class LinkedList{
    constructor(){
        this.head = null;
    }
    append(value){
        if(this.head == null){
            const temp = new Node(value,null);
            this.head = temp;
            return;
        }
        let temp = this.head;
        while(temp.next !== null){
            temp = temp.next;
        }
        temp.next = new Node(value,null);
    }
    prepend(value){
        if(this.head == null){
            const temp = new Node(value,null);
            this.head = temp;
            return;
        }
        const temp = new Node(value,this.head);
        this.head = temp;
    }
    size(){
        if(this.head == null) return 0;
        let temp = this.head,count = 1;
        while(temp.next!==null){
            count++;
            temp = temp.next;
        }
        return count;
    }
    head1(){
        if(this.head == null) return undefined;
        return this.head.data;
    }
    tail(){
        if(this.head == null) return undefined;
        let temp = this.head;
        while(temp.next !== null){
            temp = temp.next;
        }
        return temp.data;
    }
    at(index){
        if(this.head == null) return undefined;
        let temp = this.head;
        for(let i=0;i<index;i++){
            if(temp.next == null) return undefined;
            temp = temp.next;
        }
        return temp.data;
    }
    pop(){
        if(this.head == null) return undefined;
        const temp = this.head;
        this.head = temp.next;
        return temp.data;
    }
    contains(value){
        if(this.head == null) return false;
        let temp = this.head;
        while(temp !== null){
            if(temp.data == value) return true;
            temp = temp.next;
        }
        return false;
    }
    findIndex(value){
        if(this.head == null) return -1;
        let count = 0;
        let temp = this.head;
        while(temp !== null){
            if(temp.data == value) return count;
            count++;
            temp = temp.next;
        }
        return -1;
    }
    toString(){
        if(this.head == null) return "";
        let temp = this.head;
        let result = "";
        while(temp!== null){
            result = result + "( "+temp.data+" ) -> ";
            temp = temp.next;
        }
        result = result + "null";
        console.log(result);
    }
}

module.exports = LinkedList;