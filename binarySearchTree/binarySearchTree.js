class Node{
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class BinaryST{
    constructor(array1){
        this.root = this.buildTree(array1);
    }
    buildTree(array1){
        if(array1.length === 0) return null;
        const newArr = [...new Set(array1)].sort((a,b)=>a-b);
        const rootNode = this.getBST(newArr,0,newArr.length-1);
        return rootNode;
    }
    getBST(arr,start,end){
        if(start>end) return null;
        const mid = Math.floor((start+end)/2);
        const root = new Node(arr[mid]);
        root.left = this.getBST(arr,start,mid-1);
        root.right = this.getBST(arr,mid+1,end);
        return root;
    }
    includes(value,node = this.root){
        if(node == null) return false;
        let bool;
        if(node.data == value) return true;
        else if(node.data>value){
            bool = this.includes(value,node.left);
        }
        else{
            bool = this.includes(value,node.right);
        }
        return bool;
    }
    insert(value){
        const temp = new Node(value);
        if(this.root === null){
            this.root = temp;
            return this.root;
        }
        let curr = this.root;
        while(curr!=null){
            if(curr.data === value){
                return this.root;
            }
            else if(curr.data>value && curr.left !== null){
                curr = curr.left;
            }
            else if(curr.data<value && curr.right !== null){
                curr = curr.right;
            }
            else{
                break;
            }
        }
        if(curr.data<value){
            curr.right = temp;
        }
        else if(curr.data>value){
            curr.left = temp;
        }
        return this.root;
    }
    getSuccessor(node){
        node=node.right;
        while(node!==null&&node.left!==null){
            node = node.left;
        }
        return node;
    }
    deleteItem(value,node = this.root){
        this.root = this.deleteItem1(value,node);
        return this.root;
    }
    deleteItem1(value,node = this.root){
        if(node===null) return node;
        if(value<node.data){
            node.left = this.deleteItem1(value,node.left);
        }
        else if(value>node.data){
            node.right = this.deleteItem1(value,node.right);
        }
        else{
            if(node.left == null){
                return node.right;
            }
            if(node.right == null){
                return node.left;
            }
            const succ = this.getSuccessor(node);
            node.data = succ.data;
            node.right = this.deleteItem1(succ.data,node.right);
        }
        return node;
    }
    levelOrderForEach(cb,node = this.root){
        if(!(typeof cb === "function")) {
            throw new Error("A callback is required");
        }
        if(node == null) return;
        const queue = [node];
        while(queue.length!==0){
            const curr = queue[0];
            cb(curr.data);
            if(curr.left!==null) queue.push(curr.left);
            if(curr.right!==null) queue.push(curr.right);
            queue.shift();
        }
        return node;
    }
    inOrderForEach(cb,node = this.root){
        if(!(typeof cb === "function")) {
            throw new Error("A callback is required");
        }
        if(node == null) return;
        this.inOrderForEach(cb,node.left);
        cb(node.data);
        this.inOrderForEach(cb,node.right);
    }
    preOrderForEach(cb,node = this.root){
        if(!(typeof cb === "function")) {
            throw new Error("A callback is required");
        }
        if(node == null) return;
        cb(node.data);
        this.preOrderForEach(cb,node.left);
        this.preOrderForEach(cb,node.right);
    }
    postOrderForEach(cb,node = this.root){
        if(!(typeof cb === "function")) {
            throw new Error("A callback is required");
        }
        if(node == null) return;
        this.postOrderForEach(cb,node.left);
        this.postOrderForEach(cb,node.right);
        cb(node.data);
    }
    height(value,node = this.root){
        if(node == null) return;
        if(node.data>value){
            return this.height(value,node.left);
        }
        else if(node.data<value){
            return this.height(value,node.right);
        }
        else{
            return this.getHeight(node);
        }
    }
    getHeight(node = this.root){
        if(node == null) return -1;
        return 1 + Math.max(this.getHeight(node.left),this.getHeight(node.right));
    }
    depth(value,node = this.root){
        if(node == null) return;
        let depth = 0;
        let curr = node;
        while(curr!==null){
            if(curr.data == value){
                return depth;
            }
            else if(curr.data > value){
                curr = curr.left;
            }
            else{
                curr = curr.right;
            }
            depth++;
        }
        return;
    }
    isBalanced(node = this.root){
        if(node == null) return true;
        const bool = Math.abs(this.getHeight(node.left) - this.getHeight(node.right)) <= 1;
        if(!bool) return false;
        return bool && this.isBalanced(node.left) && this.isBalanced(node.right);
    }
    rebalance(node = this.root){
        if(node == null) return this.root;
        const arr = [];
        this.inOrderForEach((value)=>{
            arr.push(value);
        });
        this.root = this.buildTree(arr);
        return this.root;
    }
}

module.exports = BinaryST;
