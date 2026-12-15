class Node {
    constructor(key = null, value = null,node = null){
        this.key = key;
        this.data = value;
        this.next = node;
    }
};

class LinkedList{
    constructor(){
        this.head = null;
    }
    append(key,value){
        if(this.head == null){
            const temp = new Node(key,value,null);
            this.head = temp;
            return;
        }
        let temp = this.head;
        while(temp.next !== null){
            temp = temp.next;
        }
        temp.next = new Node(key,value,null);
    }
    prepend(key,value){
        if(this.head == null){
            const temp = new Node(key,value,null);
            this.head = temp;
            return;
        }
        const temp = new Node(key,value,this.head);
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
    atKey(index){
        if(this.head == null) return undefined;
        let temp = this.head;
        for(let i=0;i<index;i++){
            if(temp.next == null) return undefined;
            temp = temp.next;
        }
        return temp.key;
    }
    pop(){
        if(this.head == null) return undefined;
        const temp = this.head;
        this.head = temp.next;
        return temp.data;
    }
    containsVal(value){
        if(this.head == null) return false;
        let temp = this.head;
        while(temp !== null){
            if(temp.data == value) return true;
            temp = temp.next;
        }
        return false;
    }
    containsKey(key){
        if(this.head == null) return false;
        let temp = this.head;
        while(temp !== null){
            if(temp.key == key) return true;
            temp = temp.next;
        }
        return false;
    }
    findIndexVal(value){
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
    findIndexKey(key){
        if(this.head == null) return -1;
        let count = 0;
        let temp = this.head;
        while(temp !== null){
            if(temp.key == key) return count;
            count++;
            temp = temp.next;
        }
        return -1;
    }
    modifyKey(index,value){
        let temp = this.head;
        for(let i = 0;i<index;i++){
            temp = temp.next;
        }
        temp.data = value;
    }
    toString(){
        if(this.head == null) return "";
        let temp = this.head;
        let result = "";
        while(temp!== null){
            result = result + "( "+temp.key+" : "+temp.data+" ) -> ";
            temp = temp.next;
        }
        result = result + "null";
        return result;
    }
    removeAtIdx(idx){
        if(idx == 0){
            this.pop();
            return;
        }
        let temp = this.head;
        let prev = this.head;
        for(let i = 0;i<idx;i++){
            prev = temp;
            temp = temp.next;
        }
        let cur = temp.next;
        prev.next = cur;
        temp.next = null;
        temp.data = null;
        temp.key = null;
    }
}

class hashMap{
    constructor(lf=0.75,cp=16){
        this.loadFactor = lf;
        this.capacity = cp;
        this.arr = Array(this.capacity);
        this.len = 0;
        this.maxload = lf * cp;
    }
    updateMaxLoad(){
        this.maxload = this.capacity * this.loadFactor;
    }
    loadExceed(){
        return (this.len +1) > this.maxload;
    }
    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }
        const retVal = hashCode % this.capacity;
        this.checkInput(retVal);
        return retVal;
    }
    loadfix(){
         if(this.loadExceed()){
            this.capacity *= 2;
            this.updateMaxLoad();
            const entries = this.entries();
            this.clear();
            entries.forEach((item)=>{
                this.set(item[0],item[1]);
            })
            return;
        }
    }
    set(key, value){
        let hashcode = this.hash(key);
        if(this.loadExceed()&&((!this.arr[hashcode])||
        (!this.arr[hashcode].containsKey(key)))){
            this.loadfix();
            hashcode = this.hash(key);
        }
        if(!this.arr[hashcode]){
            this.arr[hashcode] = new LinkedList();
            this.arr[hashcode].prepend(key,value);
            this.len++;
        }
        else if(this.arr[hashcode].containsKey(key)){
            const idx = this.arr[hashcode].findIndexKey(key);
            if(idx!== -1){
                this.arr[hashcode].modifyKey(idx,value);
            }
        }
        else{
            this.arr[hashcode].prepend(key,value);
            this.len++;
        }
    }
    get(key){
        const hashcode = this.hash(key);
        if(!this.arr[hashcode]) return undefined;
        if(this.arr[hashcode].containsKey(key)){
            const idx = this.arr[hashcode].findIndexKey(key);
            if(idx!== -1){
                return this.arr[hashcode].at(idx);
            }
        }
        return undefined;
    }
    has(key){
        const hashcode = this.hash(key);
        if(!this.arr[hashcode]) return false;
        if(this.arr[hashcode].containsKey(key)){
            return true;
        }
        return false;
    }
    remove(key){
        const hashcode = this.hash(key);
        if(!this.arr[hashcode]) return false;
        if(this.arr[hashcode].containsKey(key)){
            const idx = this.arr[hashcode].findIndexKey(key);
            if(idx!== -1){
                this.arr[hashcode].removeAtIdx(idx);
            }
            this.len--;
            return true;
        }
        return false;
    }
    length(){
        return this.len;
    }
    checkInput(index){
        if (index < 0 || index >= this.capacity) {
            throw new Error("Trying to access index out of bounds");
        }
    }
    clear(){
        this.arr = Array(this.capacity);
        this.len = 0;
    }
    keys(){
        const keysarray = [];
        for(const val of this.arr){
            if(val == undefined) continue;
            for(let i=0;i<val.size();i++){
                keysarray.push(val.atKey(i));
            }
        }
        return keysarray;
    }
    values(){
        const valsarray = [];
        for(const val of this.arr){
            if(val == undefined) continue;
            for(let i=0;i<val.size();i++){
                valsarray.push(val.at(i));
            }
        }
        return valsarray;
    }
    entries(){
        const entsarray = [];
        for(const val of this.arr){
            if(val == undefined) continue;
            for(let i=0;i<val.size();i++){
                entsarray.push([val.atKey(i),val.at(i)]);
            }
        }
        return entsarray;
    }
}

module.exports = hashMap;